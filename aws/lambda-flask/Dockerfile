# Imagen base oficial de AWS Lambda con Python 3.10
FROM public.ecr.aws/lambda/python:3.10

# Copiamos el archivo de dependencias
COPY requirements.txt ./

# Instalamos las dependencias dentro del contenedor
RUN pip install --no-cache-dir -r requirements.txt

# Copiamos el resto de los archivos del proyecto
COPY . ${LAMBDA_TASK_ROOT}

# Establecemos la función de entrada (Lambda busca esta función cuando se ejecuta)
CMD ["app.lambda_handler"]
