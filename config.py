import os

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'sua-chave-secreta'
    SQLALCHEMY_DATABASE_URI = (
        'mssql+pyodbc://sa:jblimpeza2015@SRVDB01/SistemaRS?driver=ODBC+Driver+18+for+SQL+Server&TrustServerCertificate=yes'
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False

