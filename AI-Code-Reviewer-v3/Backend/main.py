from fastapi import FastAPI
from api.routes.review_routes import router as review_router
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="AI Code Reviewer v3")

# Include routes
app.include_router(review_router, prefix="/api/review", tags=["review"])

@app.get("/")
def root():
    return {"message": "AI Code Reviewer v3 backend is running!"}
