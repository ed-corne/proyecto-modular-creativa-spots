from flask import Flask, request, jsonify, url_for
from flask_cors import CORS
from model import load_model, preprocess_image, extract_features, predict_class
from scipy.spatial.distance import cosine, euclidean, cityblock
#from mangum import Mangum
import boto3, json, numpy as np
import serverless_wsgi

app = Flask(__name__)
CORS(app)

#  Configura S3
s3 = boto3.client("s3")
BUCKET_NAME = "creativa-data"

#  Carga modelo (una sola vez al inicio)
model, feature_extractor, device, classes = load_model()

def load_json_from_s3(key):
    obj = s3.get_object(Bucket=BUCKET_NAME, Key=key)
    return json.loads(obj["Body"].read().decode("utf-8"))

@app.route("/search", methods=["POST"])
def search_similar():
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400

    file = request.files["file"]
    image_tensor = preprocess_image(file, device)
    query_vector = extract_features(feature_extractor, image_tensor).cpu().numpy()

    feature_database = load_json_from_s3("data/features.json")
    metadata = load_json_from_s3("data/imageMetadata.json")

    image_names = list(feature_database.keys())
    vectors = np.array([feature_database[name] for name in image_names])

    results = []
    for i, vec in enumerate(vectors):
        name = image_names[i]
        cos_sim = 1 - cosine(query_vector, vec)
        eucl = euclidean(query_vector, vec)
        manh = cityblock(query_vector, vec)

        meta = metadata.get(name, {})
        results.append({
            "image": name,
            "url": f"https://{BUCKET_NAME}.s3.amazonaws.com/images/archive/{name}",
            "lat": meta.get("lat"),
            "long": meta.get("long"),
            "cosine_similarity": float(cos_sim),
            "euclidean_distance": float(eucl),
            "manhattan_distance": float(manh)
        })

    results.sort(key=lambda x: (-x["cosine_similarity"], x["euclidean_distance"], x["manhattan_distance"]))
    return jsonify({"query_image": file.filename, "results": results[:10]})

# Handler para AWS Lambda
#lambda_handler = Mangum(app)


def lambda_handler(event, context):
    return serverless_wsgi.handle_request(app, event, context)

