import enum
from typing import Literal

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from pwdlib import PasswordHash
from sqlalchemy import Column, Enum as SQLEnum, Integer, String, text
from sqlalchemy.orm import Session

from db import Base, engine, get_db

password_hash = PasswordHash.recommended()


class RoleEnum(str, enum.Enum):
    empleado = "empleado"
    cliente = "cliente"
    admin = "admin"


# 1. Modelo de tabla en Neon con roles
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(
        SQLEnum(RoleEnum, name="user_role_enum"),
        default=RoleEnum.cliente,
        nullable=False,
    )


# 2. Schemas
class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    role: Literal["empleado", "cliente", "admin"] = "cliente"


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


app = FastAPI(title="API Proyecto")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)


@app.get("/")
def root():
    return {"status": "ok"}


@app.get("/health/db")
def health_db(db: Session = Depends(get_db)):
    version = db.execute(text("SELECT version();")).scalar()
    return {"connected": True, "postgres_version": version}


@app.post("/api/register", status_code=status.HTTP_201_CREATED)
def register(data: RegisterRequest, db: Session = Depends(get_db)):
    email_clean = data.email.lower().strip()
    existing = db.query(User).filter(User.email == email_clean).first()
    if existing:
        raise HTTPException(status_code=400, detail="El correo ya está registrado")

    new_user = User(
        email=email_clean,
        password_hash=password_hash.hash(data.password),
        role=RoleEnum(data.role),
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {
        "id": new_user.id,
        "email": new_user.email,
        "role": new_user.role.value,
    }


@app.post("/api/login")
def login(data: LoginRequest, db: Session = Depends(get_db)):
    email_clean = data.email.lower().strip()
    user = db.query(User).filter(User.email == email_clean).first()

    if not user or not password_hash.verify(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Correo o contraseña incorrectos")

    return {
        "message": "Inicio de sesión exitoso",
        "user": {
            "id": user.id,
            "email": user.email,
            "role": user.role.value,
        },
    }