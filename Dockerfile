FROM python:3.11-slim

# Create non-root user (required by Hugging Face Spaces, UID 1000)
RUN useradd -m -u 1000 user
ENV HOME=/home/user \
    PATH=/home/user/.local/bin:$PATH \
    HF_HOME=/home/user/.cache/huggingface \
    RAW_LOG_PATH=data/raw/demo_logs.log \
    PYTHONUNBUFFERED=1

WORKDIR /app

# Install CPU-only PyTorch first (~200MB vs ~2.5GB CUDA wheel), then app deps
COPY requirements.txt .
RUN pip install --no-cache-dir torch --index-url https://download.pytorch.org/whl/cpu \
    && pip install --no-cache-dir -r requirements.txt

# Copy application code & curated demo logs
COPY --chown=user:user main.py ./
COPY --chown=user:user src/ ./src/
COPY --chown=user:user data/raw/demo_logs.log ./data/raw/demo_logs.log
RUN mkdir -p /app/data/processed && chown -R user:user /app/data

USER user

# Pre-download HuggingFace models into the image so cold starts take seconds
RUN python -c "from sentence_transformers import SentenceTransformer, CrossEncoder; SentenceTransformer('all-MiniLM-L6-v2'); CrossEncoder('cross-encoder/ms-marco-MiniLM-L-6-v2')"

EXPOSE 7860

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "7860"]

