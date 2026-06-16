from fastapi import APIRouter, Request
import httpx

TaskRouter = APIRouter(prefix="/taskservice")

TASK_SERVICE_URL = "http://localhost:3000/task"

@TaskRouter.post("/createtask")
async def createtask(request: Request, data: dict):
    token = request.headers.get("token", "")
    async with httpx.AsyncClient() as client:
        response = await client.post(f"{TASK_SERVICE_URL}/createtask", json=data, headers={"token": token})
        return response.json()

@TaskRouter.get("/getalltasks/{page}/{size}")
async def getalltasks(page: int, size: int, request: Request):
    token = request.headers.get("token", "")
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{TASK_SERVICE_URL}/getalltasks/{page}/{size}", headers={"token": token})
        return response.json()

@TaskRouter.get("/gettask/{id}")
async def gettask(id: str, request: Request):
    token = request.headers.get("token", "")
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{TASK_SERVICE_URL}/gettask/{id}", headers={"token": token})
        return response.json()

@TaskRouter.put("/updatetask/{id}")
async def updatetask(id: str, request: Request, data: dict):
    token = request.headers.get("token", "")
    async with httpx.AsyncClient() as client:
        response = await client.put(f"{TASK_SERVICE_URL}/updatetask/{id}", json=data, headers={"token": token})
        return response.json()

@TaskRouter.delete("/deletetask/{id}")
async def deletetask(id: str, request: Request):
    token = request.headers.get("token", "")
    async with httpx.AsyncClient() as client:
        response = await client.delete(f"{TASK_SERVICE_URL}/deletetask/{id}", headers={"token": token})
        return response.json()