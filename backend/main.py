from fastapi import FastAPI

from models import Base
from database import engine

from fastapi import Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import SessionLocal
import models, schemas

from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Backend is running"}

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/register", response_model=schemas.UserOut)
def register_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(models.User).filter(models.User.username == user.username).first()
    if existing_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail = "Username already exists")

    new_user = models.User(username = user.username, password = user.password)

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user

@app.post("/login", response_model = schemas.UserOut)
def login_user(user: schemas.UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if not db_user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    
    if db_user.password != user.password:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail= "Incorrect password")
    
    return db_user

@app.post("/add-note", response_model = schemas.NoteOut)
def add_note(note: schemas.NoteCreate, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.id == note.user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    
    new_note = models.Note(content = note.content, user_id = note.user_id)

    db.add(new_note)
    db.commit()
    db.refresh(new_note)

    return new_note

@app.get("/notes/{user_id}", response_model=list[schemas.NoteOut])
def get_notes(user_id: int, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail = "User not found")
    
    notes = db.query(models.Note).filter(models.Note.user_id == user_id).all()
    
    return notes

