from __future__ import annotations

from fastapi import FastAPI, APIRouter, HTTPException, Query, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import re
import smtplib
from email.message import EmailMessage

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Reddington Global Consultancy API")
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# ============== OPTIONAL EMAIL (SMTP) ==============

def _smtp_settings():
    host = os.getenv("SMTP_HOST")
    port_raw = os.getenv("SMTP_PORT", "587")
    username = os.getenv("SMTP_USERNAME")
    password = os.getenv("SMTP_PASSWORD")
    from_email = os.getenv("SMTP_FROM") or username
    use_tls = os.getenv("SMTP_USE_TLS", "true").lower() == "true"

    try:
        port = int(port_raw)
    except ValueError:
        port = 587

    return {
        "host": host,
        "port": port,
        "username": username,
        "password": password,
        "from_email": from_email,
        "use_tls": use_tls,
        "to_leads": os.getenv("SMTP_TO_LEADS") or os.getenv("SMTP_TO"),
        "to_careers": os.getenv("SMTP_TO_CAREERS") or os.getenv("SMTP_TO"),
        "to_newsletter": os.getenv("SMTP_TO_NEWSLETTER") or os.getenv("SMTP_TO"),
    }


def _send_smtp_email(to_email: str, subject: str, text_body: str):
    settings = _smtp_settings()
    if not settings.get("host") or not settings.get("from_email") or not to_email:
        logger.info("SMTP not configured; skipping email notification")
        return

    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = settings["from_email"]
    msg["To"] = to_email
    msg.set_content(text_body)

    try:
        with smtplib.SMTP(settings["host"], settings["port"], timeout=12) as smtp:
            if settings.get("use_tls"):
                smtp.starttls()
            if settings.get("username") and settings.get("password"):
                smtp.login(settings["username"], settings["password"])
            smtp.send_message(msg)
    except Exception:
        logger.exception("Failed sending SMTP email")


def notify_new_lead(lead: Lead):
    settings = _smtp_settings()
    to_email = settings.get("to_leads")
    if not to_email:
        return
    subject = f"New lead: {lead.name} ({lead.score}/100)"
    body = "\n".join(
        [
            "A new lead has been submitted:",
            "",
            f"Name: {lead.name}",
            f"Email: {lead.email}",
            f"Phone: {lead.phone or '-'}",
            f"Company: {lead.company or '-'}",
            f"Company size: {lead.company_size or '-'}",
            f"Budget: {lead.budget or '-'}",
            f"Service interest: {lead.service_interest or '-'}",
            f"Source: {lead.source}",
            f"Language: {lead.language}",
            f"Score: {lead.score}",
            "",
            f"Message:\n{lead.message or '-'}",
            "",
            f"Created: {lead.created_at}",
        ]
    )
    _send_smtp_email(to_email=to_email, subject=subject, text_body=body)


def notify_career_application(app_obj: CareerApplication):
    settings = _smtp_settings()
    to_email = settings.get("to_careers")
    if not to_email:
        return
    subject = f"Career application: {app_obj.name} — {app_obj.position}"
    body = "\n".join(
        [
            "A new career application has been submitted:",
            "",
            f"Name: {app_obj.name}",
            f"Email: {app_obj.email}",
            f"Phone: {app_obj.phone}",
            f"Position: {app_obj.position}",
            f"Experience (years): {app_obj.experience_years}",
            f"Current company: {app_obj.current_company or '-'}",
            f"LinkedIn: {app_obj.linkedin_url or '-'}",
            "",
            f"Cover letter:\n{app_obj.cover_letter or '-'}",
            "",
            f"Language: {app_obj.language}",
            f"Created: {app_obj.created_at}",
        ]
    )
    _send_smtp_email(to_email=to_email, subject=subject, text_body=body)


def notify_newsletter_subscription(newsletter: Newsletter):
    settings = _smtp_settings()
    to_email = settings.get("to_newsletter")
    if not to_email:
        return
    subject = f"Newsletter subscription: {newsletter.email}"
    body = "\n".join(
        [
            "A new newsletter subscription has been created:",
            "",
            f"Email: {newsletter.email}",
            f"Language: {newsletter.language}",
            f"Active: {newsletter.active}",
            f"Subscribed: {newsletter.subscribed_at}",
        ]
    )
    _send_smtp_email(to_email=to_email, subject=subject, text_body=body)

# ============== MODELS ==============

class LeadCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    company_size: Optional[str] = None
    budget: Optional[str] = None
    service_interest: Optional[str] = None
    message: Optional[str] = None
    source: str = "contact_form"
    language: str = "en"

class Lead(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    company_size: Optional[str] = None
    budget: Optional[str] = None
    service_interest: Optional[str] = None
    message: Optional[str] = None
    source: str
    language: str
    score: int = 0
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class NewsletterSubscribe(BaseModel):
    email: EmailStr
    language: str = "en"

class Newsletter(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str
    language: str
    subscribed_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    active: bool = True

class CareerApplicationCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    position: str
    experience_years: int
    current_company: Optional[str] = None
    linkedin_url: Optional[str] = None
    cover_letter: Optional[str] = None
    language: str = "en"

class CareerApplication(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    position: str
    experience_years: int
    current_company: Optional[str] = None
    linkedin_url: Optional[str] = None
    cover_letter: Optional[str] = None
    language: str
    status: str = "pending"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class ChatMessage(BaseModel):
    message: str
    session_id: Optional[str] = None
    language: str = "en"

class ChatResponse(BaseModel):
    response: str
    session_id: str
    suggested_actions: List[str] = []

class BlogPost(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    title_hi: Optional[str] = None
    slug: str
    excerpt: str
    excerpt_hi: Optional[str] = None
    content: str
    content_hi: Optional[str] = None
    author: str
    category: str
    image_url: str
    published: bool = True
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

# ============== LEAD SCORING ==============

def calculate_lead_score(lead: LeadCreate) -> int:
    score = 0
    
    # Company size scoring
    size_scores = {
        "1-10": 10,
        "11-50": 20,
        "51-200": 35,
        "201-500": 50,
        "500+": 70
    }
    if lead.company_size:
        score += size_scores.get(lead.company_size, 10)
    
    # Budget scoring
    budget_scores = {
        "under_10k": 5,
        "10k_50k": 15,
        "50k_100k": 30,
        "100k_500k": 50,
        "500k_plus": 80
    }
    if lead.budget:
        score += budget_scores.get(lead.budget, 5)
    
    # Service interest scoring
    service_scores = {
        "recruitment": 20,
        "management_consulting": 30,
        "retail_solutions": 25,
        "contact_center": 20,
        "business_transformation": 35
    }
    if lead.service_interest:
        score += service_scores.get(lead.service_interest, 15)
    
    # Has company name
    if lead.company:
        score += 10
    
    # Has phone
    if lead.phone:
        score += 5
    
    # Has detailed message
    if lead.message and len(lead.message) > 100:
        score += 10
    
    return min(score, 100)

# ============== MOCK CHATBOT ==============

CHATBOT_RESPONSES = {
    "en": {
        "greeting": "Hello! Welcome to Reddington Global Consultancy. I'm your virtual assistant. How can I help you today?",
        "services": "We offer comprehensive consulting services including:\n\n• Recruitment Solutions\n• Management Consultancy\n• Retail Requirement Solutions\n• Virtual Contact Center Services\n• Business Transformation & Consulting\n\nWhich service would you like to know more about?",
        "recruitment": "Our Recruitment Solutions help organizations find and retain top talent. We specialize in executive search, bulk hiring, and specialized recruitment across industries. Would you like to schedule a consultation?",
        "consulting": "Our Management Consultancy services help businesses optimize operations, improve efficiency, and drive growth. We work with enterprises of all sizes across multiple sectors.",
        "contact": "You can reach us at:\n\n📧 sales@reddingtonglobal.com\n📱 +91 9818224495 (India)\n📱 +1 9545563969 (USA)\n\nOr fill out our contact form and we'll get back to you within 24 hours!",
        "careers": "We're always looking for talented professionals! Visit our Careers page to explore current openings. We offer competitive compensation, growth opportunities, and a dynamic work environment.",
        "default": "I'd be happy to help you with that. For detailed information, I recommend speaking with our consultants. Would you like me to connect you with our team, or would you prefer to explore our services first?"
    },
    "hi": {
        "greeting": "नमस्ते! रेडिंगटन ग्लोबल कंसल्टेंसी में आपका स्वागत है। मैं आपका वर्चुअल असिस्टेंट हूं। आज मैं आपकी कैसे मदद कर सकता हूं?",
        "services": "हम व्यापक परामर्श सेवाएं प्रदान करते हैं जिनमें शामिल हैं:\n\n• भर्ती समाधान\n• प्रबंधन परामर्श\n• खुदरा आवश्यकता समाधान\n• वर्चुअल कॉन्टैक्ट सेंटर सेवाएं\n• व्यापार परिवर्तन और परामर्श\n\nआप किस सेवा के बारे में अधिक जानना चाहेंगे?",
        "default": "मुझे आपकी मदद करने में खुशी होगी। विस्तृत जानकारी के लिए, मैं हमारे सलाहकारों से बात करने की सिफारिश करता हूं।"
    }
}

def get_chatbot_response(message: str, language: str = "en") -> tuple:
    message_lower = message.lower()
    responses = CHATBOT_RESPONSES.get(language, CHATBOT_RESPONSES["en"])
    
    suggested_actions = []
    
    if any(word in message_lower for word in ["hello", "hi", "hey", "नमस्ते", "हाय"]):
        return responses["greeting"], ["View Services", "Contact Us", "Careers"]
    
    if any(word in message_lower for word in ["service", "offer", "सेवा", "provide"]):
        return responses["services"], ["Recruitment", "Consulting", "Contact Center"]
    
    if any(word in message_lower for word in ["recruit", "hiring", "talent", "भर्ती"]):
        return responses.get("recruitment", responses["default"]), ["Schedule Consultation", "View Services"]
    
    if any(word in message_lower for word in ["consult", "management", "परामर्श"]):
        return responses.get("consulting", responses["default"]), ["Schedule Consultation", "View Services"]
    
    if any(word in message_lower for word in ["contact", "reach", "संपर्क", "phone", "email"]):
        return responses.get("contact", responses["default"]), ["Contact Form", "View Offices"]
    
    if any(word in message_lower for word in ["career", "job", "नौकरी", "opening", "work"]):
        return responses.get("careers", responses["default"]), ["View Openings", "Apply Now"]
    
    return responses["default"], ["View Services", "Contact Us", "Schedule Consultation"]

# ============== API ROUTES ==============

@api_router.get("/")
async def root():
    return {"message": "Reddington Global Consultancy API", "status": "active"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now(timezone.utc).isoformat()}

# Lead Management
@api_router.post("/leads", response_model=Lead)
async def create_lead(lead_data: LeadCreate, background_tasks: BackgroundTasks):
    score = calculate_lead_score(lead_data)
    lead = Lead(
        name=lead_data.name,
        email=lead_data.email,
        phone=lead_data.phone,
        company=lead_data.company,
        company_size=lead_data.company_size,
        budget=lead_data.budget,
        service_interest=lead_data.service_interest,
        message=lead_data.message,
        source=lead_data.source,
        language=lead_data.language,
        score=score
    )
    doc = lead.model_dump()
    await db.leads.insert_one(doc)
    logger.info(f"New lead created: {lead.email} with score {score}")

    # Optional notification (no-op if SMTP env not configured)
    background_tasks.add_task(notify_new_lead, lead)
    return lead

@api_router.get("/leads", response_model=List[Lead])
async def get_leads(skip: int = 0, limit: int = 100):
    leads = await db.leads.find({}, {"_id": 0}).skip(skip).limit(limit).to_list(limit)
    return leads

# Newsletter
@api_router.post("/newsletter/subscribe", response_model=Newsletter)
async def subscribe_newsletter(data: NewsletterSubscribe, background_tasks: BackgroundTasks):
    existing = await db.newsletter.find_one({"email": data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already subscribed")
    
    newsletter = Newsletter(email=data.email, language=data.language)
    doc = newsletter.model_dump()
    await db.newsletter.insert_one(doc)
    logger.info(f"New newsletter subscription: {data.email}")

    background_tasks.add_task(notify_newsletter_subscription, newsletter)
    return newsletter

# Career Applications
@api_router.post("/careers/apply", response_model=CareerApplication)
async def submit_career_application(application: CareerApplicationCreate, background_tasks: BackgroundTasks):
    app_obj = CareerApplication(
        name=application.name,
        email=application.email,
        phone=application.phone,
        position=application.position,
        experience_years=application.experience_years,
        current_company=application.current_company,
        linkedin_url=application.linkedin_url,
        cover_letter=application.cover_letter,
        language=application.language
    )
    doc = app_obj.model_dump()
    await db.career_applications.insert_one(doc)
    logger.info(f"New career application: {application.email} for {application.position}")

    background_tasks.add_task(notify_career_application, app_obj)
    return app_obj

@api_router.get("/careers/positions")
async def get_open_positions():
    positions = [
        {
            "id": "sr-consultant",
            "title": "Senior Management Consultant",
            "title_hi": "वरिष्ठ प्रबंधन सलाहकार",
            "department": "Consulting",
            "location": "Gurugram, India",
            "type": "Full-time",
            "experience": "5-8 years",
            "description": "Lead strategic consulting engagements for Fortune 500 clients."
        },
        {
            "id": "recruitment-specialist",
            "title": "Recruitment Specialist",
            "title_hi": "भर्ती विशेषज्ञ",
            "department": "Recruitment Solutions",
            "location": "Gurugram, India",
            "type": "Full-time",
            "experience": "3-5 years",
            "description": "Drive end-to-end recruitment for enterprise clients."
        },
        {
            "id": "business-analyst",
            "title": "Business Analyst",
            "title_hi": "बिजनेस एनालिस्ट",
            "department": "Business Transformation",
            "location": "Remote / Hybrid",
            "type": "Full-time",
            "experience": "2-4 years",
            "description": "Analyze business processes and recommend improvements."
        },
        {
            "id": "contact-center-lead",
            "title": "Contact Center Operations Lead",
            "title_hi": "कॉन्टैक्ट सेंटर ऑपरेशंस लीड",
            "department": "Virtual Contact Center",
            "location": "Sheridan, WY / Remote",
            "type": "Full-time",
            "experience": "4-6 years",
            "description": "Oversee virtual contact center operations and team performance."
        }
    ]
    return positions

# Chat / AI Assistant (Mocked)
@api_router.post("/chat", response_model=ChatResponse)
async def chat_with_assistant(chat: ChatMessage):
    session_id = chat.session_id or str(uuid.uuid4())
    response_text, suggested_actions = get_chatbot_response(chat.message, chat.language)
    
    # Store chat history
    chat_doc = {
        "session_id": session_id,
        "user_message": chat.message,
        "bot_response": response_text,
        "language": chat.language,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }
    await db.chat_history.insert_one(chat_doc)
    
    return ChatResponse(
        response=response_text,
        session_id=session_id,
        suggested_actions=suggested_actions
    )

# Blog Posts
@api_router.get("/blog/posts")
async def get_blog_posts(category: Optional[str] = None, limit: int = 10):
    # Return mock blog posts
    posts = [
        {
            "id": "1",
            "title": "The Future of Recruitment in 2025",
            "title_hi": "2025 में भर्ती का भविष्य",
            "slug": "future-of-recruitment-2025",
            "excerpt": "Discover how AI and automation are reshaping the recruitment landscape.",
            "excerpt_hi": "जानें कि AI और ऑटोमेशन भर्ती परिदृश्य को कैसे बदल रहे हैं।",
            "content": "In 2025, recruitment teams are moving beyond keyword matching into structured talent intelligence.\n\nKey shifts:\n- Skills-first hiring\n- Structured interviews with calibrated scoring\n- Automation for scheduling and screening\n- Human-led decision making for final selection\n\nReddington helps clients design hiring systems that reduce time-to-hire without sacrificing quality.",
            "content_hi": "2025 में भर्ती टीमें केवल कीवर्ड मैचिंग से आगे बढ़कर टैलेंट इंटेलिजेंस पर काम कर रही हैं।\n\nमुख्य बदलाव:\n- स्किल्स-फर्स्ट हायरिंग\n- स्ट्रक्चर्ड इंटरव्यू\n- शेड्यूलिंग/स्क्रीनिंग में ऑटोमेशन\n- अंतिम चयन में मानव निर्णय\n\nरेडिंगटन क्लाइंट्स को तेज और गुणवत्तापूर्ण हायरिंग सिस्टम बनाने में मदद करता है।",
            "author": "Reddington Team",
            "category": "Recruitment",
            "image_url": "https://images.pexels.com/photos/3184423/pexels-photo-3184423.jpeg",
            "created_at": "2025-01-15T10:00:00Z"
        },
        {
            "id": "2",
            "title": "Digital Transformation Strategies for Mid-Size Businesses",
            "title_hi": "मध्यम आकार के व्यवसायों के लिए डिजिटल परिवर्तन रणनीतियां",
            "slug": "digital-transformation-strategies",
            "excerpt": "A comprehensive guide to navigating digital transformation.",
            "excerpt_hi": "डिजिटल परिवर्तन को नेविगेट करने के लिए एक व्यापक गाइड।",
            "content": "Digital transformation succeeds when it is scoped, sequenced, and governed.\n\nA pragmatic approach:\n1) Align leadership on measurable outcomes\n2) Map current processes and bottlenecks\n3) Prioritize high-leverage initiatives\n4) Implement with change management\n5) Measure adoption and ROI\n\nWe support mid-size businesses with transformation roadmaps that execute.",
            "content_hi": "डिजिटल परिवर्तन तब सफल होता है जब उसका सही स्कोप, सीक्वेंस और गवर्नेंस हो।\n\nव्यावहारिक तरीका:\n1) मापने योग्य परिणामों पर सहमति\n2) प्रक्रियाओं/बॉटलनेक्स का मैप\n3) उच्च प्रभाव पहल चुनना\n4) चेंज मैनेजमेंट के साथ इम्प्लीमेंट\n5) अपनाने और ROI को मापना\n\nहम ऐसे रोडमैप बनाते हैं जो वास्तव में execute हों।",
            "author": "Reddington Team",
            "category": "Business Transformation",
            "image_url": "https://images.pexels.com/photos/15044718/pexels-photo-15044718.jpeg",
            "created_at": "2025-01-10T10:00:00Z"
        },
        {
            "id": "3",
            "title": "Building High-Performance Contact Centers",
            "title_hi": "उच्च-प्रदर्शन कॉन्टैक्ट सेंटर बनाना",
            "slug": "high-performance-contact-centers",
            "excerpt": "Best practices for creating exceptional customer experiences.",
            "excerpt_hi": "असाधारण ग्राहक अनुभव बनाने के लिए सर्वोत्तम अभ्यास।",
            "content": "High-performance contact centers are built on clarity and systems.\n\nCore building blocks:\n- Clear SLAs and escalation paths\n- Coaching loops and QA frameworks\n- Workforce management and forecasting\n- Omnichannel routing and analytics\n\nWe design contact center operating models that scale with quality.",
            "content_hi": "उच्च-प्रदर्शन कॉन्टैक्ट सेंटर स्पष्टता और सिस्टम्स पर बनते हैं।\n\nमुख्य तत्व:\n- स्पष्ट SLA और एस्केलेशन\n- कोचिंग और QA फ्रेमवर्क\n- WFM और फोरकास्टिंग\n- ओम्नीचैनल रूटिंग और एनालिटिक्स\n\nहम ऐसे ऑपरेटिंग मॉडल बनाते हैं जो गुणवत्ता के साथ स्केल करें।",
            "author": "Reddington Team",
            "category": "Contact Center",
            "image_url": "https://images.pexels.com/photos/7709255/pexels-photo-7709255.jpeg",
            "created_at": "2025-01-05T10:00:00Z"
        }
    ]
    
    if category:
        posts = [p for p in posts if p["category"].lower() == category.lower()]
    
    return posts[:limit]


@api_router.get("/blog/posts/{slug}")
async def get_blog_post(slug: str):
    posts = await get_blog_posts()
    for p in posts:
        if p.get("slug") == slug:
            return p
    raise HTTPException(status_code=404, detail="Post not found")


@api_router.get("/case-studies")
async def get_case_studies(limit: int = 6):
    case_studies = [
        {
            "id": "cs-1",
            "title": "Reducing time-to-hire by 40%",
            "industry": "Technology",
            "summary": "Redesigned hiring funnel and implemented calibrated interviews across 6 roles.",
            "outcomes": ["-40% time-to-hire", "+22% offer acceptance", "Improved hiring manager NPS"],
        },
        {
            "id": "cs-2",
            "title": "Retail operations optimization across 200+ stores",
            "industry": "Retail",
            "summary": "Operational excellence program focused on store ops, inventory discipline, and workforce planning.",
            "outcomes": ["Reduced stock-outs", "Higher on-shelf availability", "Better staff productivity"],
        },
        {
            "id": "cs-3",
            "title": "Contact center quality + forecasting uplift",
            "industry": "Financial Services",
            "summary": "Implemented QA loops, WFM forecasting, and coaching cycles for omnichannel teams.",
            "outcomes": ["Higher CSAT", "Reduced AHT variability", "Improved schedule adherence"],
        },
    ]
    return case_studies[:limit]

# Services
@api_router.get("/services")
async def get_services():
    services = [
        {
            "id": "recruitment",
            "title": "Recruitment Solutions",
            "title_hi": "भर्ती समाधान",
            "description": "End-to-end talent acquisition solutions for enterprises.",
            "description_hi": "उद्यमों के लिए संपूर्ण प्रतिभा अधिग्रहण समाधान।",
            "icon": "Users",
            "features": ["Executive Search", "Bulk Hiring", "RPO Services", "Talent Analytics"]
        },
        {
            "id": "management_consulting",
            "title": "Management Consultancy",
            "title_hi": "प्रबंधन परामर्श",
            "description": "Strategic consulting to optimize business operations.",
            "description_hi": "व्यापार संचालन को अनुकूलित करने के लिए रणनीतिक परामर्श।",
            "icon": "TrendingUp",
            "features": ["Strategy Development", "Operational Excellence", "Change Management", "Performance Optimization"]
        },
        {
            "id": "retail_solutions",
            "title": "Retail Requirement Solutions",
            "title_hi": "खुदरा आवश्यकता समाधान",
            "description": "Comprehensive solutions for retail industry challenges.",
            "description_hi": "खुदरा उद्योग की चुनौतियों के लिए व्यापक समाधान।",
            "icon": "ShoppingBag",
            "features": ["Inventory Management", "Supply Chain", "Store Operations", "Customer Experience"]
        },
        {
            "id": "contact_center",
            "title": "Virtual Contact Center",
            "title_hi": "वर्चुअल कॉन्टैक्ट सेंटर",
            "description": "Scalable contact center solutions for global reach.",
            "description_hi": "वैश्विक पहुंच के लिए स्केलेबल कॉन्टैक्ट सेंटर समाधान।",
            "icon": "Headphones",
            "features": ["24/7 Support", "Multi-channel", "Quality Assurance", "Analytics"]
        },
        {
            "id": "business_transformation",
            "title": "Business Transformation",
            "title_hi": "व्यापार परिवर्तन",
            "description": "Drive organizational change and digital transformation.",
            "description_hi": "संगठनात्मक परिवर्तन और डिजिटल परिवर्तन को बढ़ावा दें।",
            "icon": "Rocket",
            "features": ["Digital Strategy", "Process Automation", "Technology Advisory", "Innovation Labs"]
        }
    ]
    return services

# Team/Leadership
@api_router.get("/team")
async def get_team():
    team = [
        {
            "id": "1",
            "name": "Rajesh Sharma",
            "name_hi": "राजेश शर्मा",
            "position": "Founder & CEO",
            "position_hi": "संस्थापक और सीईओ",
            "bio": "25+ years in global consulting and business transformation.",
            "bio_hi": "वैश्विक परामर्श और व्यापार परिवर्तन में 25+ वर्ष।",
            "image": "https://images.pexels.com/photos/5716001/pexels-photo-5716001.jpeg",
            "linkedin": "#"
        },
        {
            "id": "2",
            "name": "Priya Mehta",
            "name_hi": "प्रिया मेहता",
            "position": "Chief Operations Officer",
            "position_hi": "मुख्य परिचालन अधिकारी",
            "bio": "Former McKinsey partner with expertise in operational excellence.",
            "bio_hi": "परिचालन उत्कृष्टता में विशेषज्ञता के साथ पूर्व मैकिन्से पार्टनर।",
            "image": "https://images.pexels.com/photos/5716001/pexels-photo-5716001.jpeg",
            "linkedin": "#"
        },
        {
            "id": "3",
            "name": "Amit Verma",
            "name_hi": "अमित वर्मा",
            "position": "Head of Recruitment",
            "position_hi": "भर्ती प्रमुख",
            "bio": "Built recruitment practices for Fortune 500 companies.",
            "bio_hi": "फॉर्च्यून 500 कंपनियों के लिए भर्ती प्रथाओं का निर्माण किया।",
            "image": "https://images.pexels.com/photos/5716001/pexels-photo-5716001.jpeg",
            "linkedin": "#"
        },
        {
            "id": "4",
            "name": "Sarah Johnson",
            "name_hi": "सारा जॉनसन",
            "position": "VP - North America",
            "position_hi": "वीपी - उत्तरी अमेरिका",
            "bio": "Leading our US operations from Sheridan, Wyoming.",
            "bio_hi": "शेरिडन, व्योमिंग से हमारे अमेरिकी संचालन का नेतृत्व।",
            "image": "https://images.pexels.com/photos/5716001/pexels-photo-5716001.jpeg",
            "linkedin": "#"
        }
    ]
    return team

# Testimonials
@api_router.get("/testimonials")
async def get_testimonials():
    testimonials = [
        {
            "id": "1",
            "name": "Chiranjib Chatterjee",
            "company": "FINQY",
            "position": "Chief Business Officer",
            "content": "Hi Reddington team,\nMy colleagues Shankar and Bharat echo my thoughts that the team was sincere, eager to learn, and energetic!\nWe found your leadership team to be capable, mature, and thoughtful.\n\nI would also like to commend the team for their honest feedback about the product. It helped us as principals to better understand the ground realities to achieve better results.",
            "content_hi": "Hi Reddington team,\nमेरे सहयोगी शंकर और भारत मेरी बातों से सहमत हैं कि टीम ईमानदार, सीखने के लिए उत्सुक और ऊर्जावान थी।\nहमने आपकी लीडरशिप टीम को सक्षम, परिपक्व और विचारशील पाया।\n\nमैं प्रोडक्ट के बारे में ईमानदार फीडबैक के लिए भी टीम की सराहना करता हूँ। इससे हमें बेहतर परिणाम पाने के लिए ज़मीनी हकीकत समझने में मदद मिली।",
            "rating": 5
            ,
            "image": "/static/testimonials/chiranjib.png"
        },
        {
            "id": "2",
            "name": "Parveen Kumar Chamoli",
            "company": "Beetel Teletech Ltd.",
            "position": "Project & Delivery",
            "content": "Congratulations on reaching a successful one-year milestone!\nIt has been a pleasure working alongside the Reddington team. Your consistent professionalism and willingness to innovate have truly set you apart.\n\nWishing you continued growth, impactful achievements, and many more years of success.",
            "content_hi": "एक सफल एक-वर्षीय माइलस्टोन पूरा करने पर बधाई!\nरेडिंगटन टीम के साथ काम करना खुशी की बात रही। आपकी निरंतर प्रोफेशनलिज़्म और इनोवेशन की इच्छा वाकई आपको अलग बनाती है।\n\nआपके निरंतर विकास, प्रभावशाली उपलब्धियों और आने वाले वर्षों की सफलता के लिए शुभकामनाएँ।",
            "rating": 5
            ,
            "image": "/static/testimonials/parveen.png"
        },
    ]
    return testimonials

# Company Info
@api_router.get("/company/info")
async def get_company_info():
    return {
        "name": "Reddington Global Consultancy Pvt. Ltd.",
        "name_hi": "रेडिंगटन ग्लोबल कंसल्टेंसी प्रा. लि.",
        "tagline": "Transforming Businesses, Empowering Growth",
        "tagline_hi": "व्यवसायों को बदलना, विकास को सशक्त बनाना",
        "founded": 2010,
        "employees": "500+",
        "clients": "200+",
        "countries": "15+",
        "certifications": ["NASSCOM"],
        "subsidiaries": [
            {"name": "RG Consultancy", "focus": "Core Consulting"},
            {"name": "IMMERGIX", "focus": "Technology Solutions"},
            {"name": "RG Group Inc", "focus": "US Operations"},
            {"name": "RG Care Foundation", "focus": "CSR Initiatives"}
        ],
        "offices": [
            {
                "name": "RG Consultancy (HQ)",
                "address": "Tulip Ivory T-D, FL - G002 sector-70, Gurugram, Haryana 122016",
                "country": "India",
                "phone": "+91 9818224495"
            },
            {
                "name": "RG Group Inc",
                "address": "30 N Gould St Ste R, Sheridan, WY 82801",
                "country": "USA",
                "phone": "+1 9545563969"
            },
            {
                "name": "IMMERGIX",
                "address": "750, Udyog Vihar Phase 5, Sector 19, Gurugram, Haryana 122016",
                "country": "India",
                "phone": "+91 9818224495"
            }
        ],
        "contact": {
            "email": "sales@reddingtonglobal.com",
            "phone_india": "+91 9818224495",
            "phone_usa": "+1 9545563969"
        }
    }

# Statistics
@api_router.get("/stats")
async def get_stats():
    return {
        "clients_served": 200,
        "projects_completed": 500,
        "employees": 500,
        "countries": 15,
        "years_experience": 15,
        "satisfaction_rate": 98
    }

# Include router
app.include_router(api_router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
