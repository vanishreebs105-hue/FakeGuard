import pandas as pd

train = pd.read_csv("../data/train.csv")
test = pd.read_csv("../data/test.csv")

print("=" * 60)
print("TRAIN SHAPE:", train.shape)
print("TEST SHAPE:", test.shape)
print("=" * 60)

print("\nCOLUMNS:")
for col in train.columns:
    print(f"  - {col}  ({train[col].dtype})")

print("\nFIRST 5 ROWS:")
print(train.head())

print("\nCLASS DISTRIBUTION (train):")
# Adjust 'fake' below if your target column is named differently
target_col = "fake" if "fake" in train.columns else train.columns[-1]
print(train[target_col].value_counts())

print("\nMISSING VALUES:")
print(train.isnull().sum())

print("\nBASIC STATS:")
print(train.describe())