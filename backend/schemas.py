from pydantic import BaseModel

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str

class UserLogin(UserBase):
    password: str

class UserOut(UserBase):
    id: int

    class Config:
        orm_mode = True

class NoteBase(BaseModel):
    content: str

class NoteCreate(NoteBase):
    user_id: int

class NoteOut(NoteBase):
    id: int
    user_id: int

    class Config:
        orm_mode = True

