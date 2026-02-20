from sqlalchemy.orm import Session
from ..models import Task, User, UserRole
from ..schemas import TaskCreate, TaskUpdate
from typing import List, Optional

class TaskService:
    @staticmethod
    def create_task(db: Session, task: TaskCreate, owner_id: str) -> Task:
        db_task = Task(**task.dict(), owner_id=owner_id)
        db.add(db_task)
        db.commit()
        db.refresh(db_task)
        return db_task
    
    @staticmethod
    def get_tasks(db: Session, user: User, skip: int = 0, limit: int = 100) -> List[Task]:
        if user.role == UserRole.ADMIN:
            return db.query(Task).offset(skip).limit(limit).all()
        return db.query(Task).filter(Task.owner_id == user.id).offset(skip).limit(limit).all()
    
    @staticmethod
    def get_task(db: Session, task_id: str, user: User) -> Optional[Task]:
        task = db.query(Task).filter(Task.id == task_id).first()
        if not task:
            return None
        if user.role != UserRole.ADMIN and task.owner_id != user.id:
            return None
        return task
    
    @staticmethod
    def update_task(db: Session, task_id: str, task_update: TaskUpdate, user: User) -> Optional[Task]:
        task = TaskService.get_task(db, task_id, user)
        if not task:
            return None
        
        update_data = task_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(task, field, value)
        
        db.commit()
        db.refresh(task)
        return task
    
    @staticmethod
    def delete_task(db: Session, task_id: str, user: User) -> bool:
        task = TaskService.get_task(db, task_id, user)
        if not task:
            return False
        db.delete(task)
        db.commit()
        return True
