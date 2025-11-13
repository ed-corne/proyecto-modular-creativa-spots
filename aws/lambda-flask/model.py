import torch
from torchvision import models, transforms
from PIL import Image
import json
import io
import os

def load_model():
    device = torch.device("cpu")
    print(f"[INFO] Using device: {device}")

    # Cargar el modelo sin pesos preentrenados
    classification_model = models.resnet50(weights=None).to(device)

    # Cargar manualmente los pesos desde el archivo incluido en la imagen
    weights_path = os.path.join("checkpoints", "resnet50-0676ba61.pth")
    print(f"[INFO] Loading weights from: {weights_path}")
    state_dict = torch.load(weights_path, map_location=device)
    classification_model.load_state_dict(state_dict)
    classification_model.eval()

    # Crear extractor de características
    feature_extractor = torch.nn.Sequential(
        *list(classification_model.children())[:-1]
    ).to(device)
    feature_extractor.eval()

    # Cargar las clases de ImageNet
    with open("data/imagenet.json", "r") as f:
        classes = json.load(f)

    return classification_model, feature_extractor, device, classes


def preprocess_image(file, device):
    preprocess = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize(
            mean=[0.485, 0.456, 0.406], 
            std=[0.229, 0.224, 0.225]
        ),
    ])

    if hasattr(file, "stream"):
        image = Image.open(file.stream).convert("RGB")
    else:
        image = Image.open(io.BytesIO(file.read())).convert("RGB")

    return preprocess(image).unsqueeze(0).to(device)


def predict_class(model, tensor, classes):
    with torch.no_grad():
        outputs = model(tensor)
        _, predicted = outputs.max(1)
        return classes[str(predicted.item())]


def extract_features(feature_extractor, tensor):
    with torch.no_grad():
        features = feature_extractor(tensor)
        return torch.flatten(features, start_dim=1).squeeze().cpu()
