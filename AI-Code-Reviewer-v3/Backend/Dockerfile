# ---------- Stage 1: Builder / Install Dependencies ----------
    FROM python:3.11-slim AS builder

    WORKDIR /app
    
    # Install build dependencies
    RUN apt-get update && \
        apt-get install -y --no-install-recommends gcc libpq-dev curl && \
        rm -rf /var/lib/apt/lists/*
    
    # Copy and install Python dependencies
    COPY requirements.txt .
    RUN pip install --user --no-cache-dir --upgrade pip
    RUN pip install --user --no-cache-dir -r requirements.txt
    
    # Copy all source code
    COPY . .
    
    # ---------- Stage 2: Production Image ----------
    FROM python:3.11-slim
    
    WORKDIR /app
    
    # Copy Python packages from builder
    COPY --from=builder /root/.local /root/.local
    
    # Copy application source code
    COPY --from=builder /app /app
    
    # Make sure Python can find the packages
    ENV PATH=/root/.local/bin:$PATH
    ENV PYTHONPATH=/app:$PYTHONPATH
    
    # Expose backend port
    EXPOSE 8000
    
    # Run FastAPI
    CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]
    