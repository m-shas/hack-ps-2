from fastapi import APIRouter, WebSocket, WebSocketDisconnect
import asyncio
import json

router = APIRouter()

@router.websocket("/ws/telemetry")
async def websocket_telemetry(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            data = await websocket.receive_text()
            # Echo or stream simulated live metrics
            await websocket.send_text(json.dumps({"event": "TELEMETRY_PULSE", "status": "ONLINE", "active_nodes": 12}))
    except WebSocketDisconnect:
        pass
