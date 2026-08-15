import os
import tarfile
import urllib.request

LOG_URL = "https://zenodo.org/records/8196385/files/OpenStack.tar.gz?download=1"
RAW_DIR = "data/raw"
TAR_PATH = os.path.join(RAW_DIR, "OpenStack.tar.gz")
TARGET_LOG = os.path.join(RAW_DIR, "sample_logs.log")

def download_and_extract():
    os.makedirs(RAW_DIR, exist_ok=True)
    
    print("Downloading sample logs from Loghub...")
    urllib.request.urlretrieve(LOG_URL, TAR_PATH)
    print("Download complete!")
    
    print("Extracting log file...")
    with tarfile.open(TAR_PATH, "r:gz") as tar:
        tar.extractall(path=RAW_DIR)
        
    # Find the extracted log file and rename it for easy pipeline use
    for root, _, files in os.walk(RAW_DIR):
        for file in files:
            if file.endswith(".log"):
                extracted_path = os.path.join(root, file)
                os.replace(extracted_path, TARGET_LOG)
                break
                
    print(f"Log file ready at: {TARGET_LOG}")

if __name__ == "__main__":
    download_and_extract()