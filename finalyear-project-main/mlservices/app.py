from fastapi import FastAPI
from pydantic import BaseModel
from pymongo import MongoClient
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np

app = FastAPI()

# MongoDB
client = MongoClient("mongodb://localhost:27017/")
db = client["alumni_portal"]  # your DB
signups = db["signups"]       # your collection

# Sentence Transformer
model = SentenceTransformer("all-mpnet-base-v2")

class SuggestRequest(BaseModel):
    studentSkills: str
    studentAoi: str

@app.post("/suggest")
def suggest_alumni(req: SuggestRequest):
    alumni_list = list(signups.find({"role": "alumni"}))
    if not alumni_list:
        return []

    # Prepare texts for embeddings
    alumni_texts = [
        f"{a.get('skills','')} {a.get('areaOfInterest','')} {a.get('about','')}"
        for a in alumni_list
    ]
    alumni_embeddings = model.encode(alumni_texts, convert_to_numpy=True)
    faiss.normalize_L2(alumni_embeddings)

    # Encode student query
    query_vec = model.encode([f"{req.studentSkills} {req.studentAoi}"], convert_to_numpy=True)
    faiss.normalize_L2(query_vec)

    # FAISS index
    dim = alumni_embeddings.shape[1]
    index = faiss.IndexFlatIP(dim)
    index.add(alumni_embeddings)

    # Search all embeddings (k = len(alumni_list)) so we can filter
    D, I = index.search(query_vec, len(alumni_list))

    # Set a similarity threshold (0.5 works well for embeddings; adjust if needed)
    threshold = 0.5

    results = []
    for i, score in zip(I[0], D[0]):
        if score < threshold:
            continue  # skip non-matching profiles
        alumni = alumni_list[i]
        results.append({
            "_id": str(alumni.get("_id")),
            "firstName": alumni.get("firstName"),
            "lastName": alumni.get("lastName"),
            "email": alumni.get("email"),
            "phone": alumni.get("phone"),
            "skills": alumni.get("skills"),
            "areaOfInterest": alumni.get("areaOfInterest"),
            "batch": alumni.get("batch"),
            "about": alumni.get("about"),
            "imageUrl": alumni.get("imageUrl"),
            "interviewUrl": alumni.get("interviewUrl"),
            "similarity": float(score)
        })

    # Sort results by similarity descending
    results.sort(key=lambda x: x["similarity"], reverse=True)

    return results
