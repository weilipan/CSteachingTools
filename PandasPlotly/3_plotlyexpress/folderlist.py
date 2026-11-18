from pathlib import Path

# 指定資料夾路徑（'.' 代表目前程式所在的資料夾）
folder_path = Path('.')

# 取得所有檔案名稱（不包含子資料夾）
file_names = [f.name for f in folder_path.iterdir() if f.is_file()]

# 印出結果
for name in file_names:
    print(name)