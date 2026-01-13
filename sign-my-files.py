import hashlib

def compute_file_hash(file_path, algorithm='sha256'):
    """Compute the hash of a file using the specified algorithm."""
    hash_func = hashlib.new(algorithm)
    
    with open(file_path, 'rb') as file:
        # Read the file in chunks of 8192 bytes
        while chunk := file.read(8192):
            hash_func.update(chunk)
    
    return hash_func.hexdigest()

with open('C:\\Users\\abhin\\Downloads\\Art-Files\\aot\\hash.json', "a") as f:
    for i in range(1,5):
        files_hash = compute_file_hash(f"C:\\Users\\abhin\\Downloads\\Art-Files\\aot\\{i}.jpg")
        f.write(files_hash[:64])
        f.write("\n")

