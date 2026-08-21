import time
import uuid
from fastapi import Request, Response, status
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
from app.core.logging import logger

class RequestContextMiddleware(BaseHTTPMiddleware):
    """
    Enterprise Middleware attaching unique request_id and X-Process-Time-Ms header to every HTTP request.
    """
    async def dispatch(self, request: Request, call_next) -> Response:
        request_id = str(uuid.uuid4())
        request.state.request_id = request_id
        
        start_time = time.time()
        
        try:
            response = await call_next(request)
            process_time = (time.time() - start_time) * 1000
            response.headers["X-Request-ID"] = request_id
            response.headers["X-Process-Time-Ms"] = f"{process_time:.2f}"
            
            logger.info(f"path={request.url.path} method={request.method} status={response.status_code} duration={process_time:.2f}ms req_id={request_id}")
            return response
        except Exception as exc:
            process_time = (time.time() - start_time) * 1000
            logger.error(f"Unhandled Exception: path={request.url.path} error={str(exc)} duration={process_time:.2f}ms req_id={request_id}", exc_info=True)
            return JSONResponse(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                content={
                    "detail": "Internal Server Error",
                    "request_id": request_id,
                    "error_class": exc.__class__.__name__
                }
            )
