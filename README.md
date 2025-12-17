
# 🌱 Intelligent Plant Recommendation System(Rule Based to Machine Learning)

The **Intelligent Plant Recommendation System** is a simple project that recommends the most suitable indoor plant based on **temperature**, **humidity**, and **light conditions**.
What makes this project different is that the same problem is implemented in two fundamentally different ways:

A rule-based system using JavaScript

A machine learning–based system using Python

This project was built as a learning experiment to understand the difference between logic written and logic learned from data.

🧠 Why I Built This Project

At first glance, plant recommendation looks like a problem that can be easily solved using normal software:

“If temperature is high and light is strong, recommend a cactus.”

So I first built a rule-based system using JavaScript.

It worked.

But while extending it, I realized something important:

The more conditions I added, the harder it became to manage the rules.

That is when I rebuilt the same system using Machine Learning to understand why ML is used in real-world applications even when traditional programming is possible.

🌿 Part 1: Rule-Based Plant Recommendation (JavaScript)
📌 What this part does

This version uses fixed rules written manually to recommend plants based on:

Temperature

Humidity

Light level

The logic is implemented using if–else conditions.

✔ Why this approach works

Easy to implement

Easy to understand

Good for very small and fixed problem spaces

❌ Limitations I observed

Rules increase quickly as conditions grow

Difficult to handle overlapping cases

Manual updates needed for every new plant

Not adaptable to real-world variability

📌 This part exists intentionally to show the limitations of traditional software logic.
<img width="432" height="756" alt="image" src="https://github.com/user-attachments/assets/02d9b9dc-cb92-45e4-bb53-0453fb54b97c" />


🤖 Method 2: Machine Learning System (Python)

The ML system solves the same problem using data instead of fixed rules.
This project is perfect for **beginners in Machine Learning**, **students**, or anyone who wants to understand how ML models make predictions.It also uses a small language model (GPT-2) to generate a friendly explanation of *why* the plant is suitable.

Instead of writing logic manually, the model learns patterns from examples and predicts the best plant for new inputs.

## 🚀 Features

✔ Takes **temperature**, **humidity**, and **light level** as input
✔ Encodes text features using **LabelEncoder**
✔ Trains a **Random Forest Classifier** on a small demo dataset
✔ Predicts the best plant for given conditions
✔ Uses **GPT-2** to generate a human-friendly explanation
✔ Fully implemented in a Jupyter Notebook

---

## 📁 Dataset Used

The dataset is created manually inside the notebook:

| Temperature | Humidity | Light  | Plant       |
| ----------- | -------- | ------ | ----------- |
| 20          | 50       | low    | Fern        |
| 25          | 70       | medium | Peace Lily  |
| 30          | 40       | high   | Aloe Vera   |
| 35          | 30       | high   | Cactus      |
| 22          | 85       | low    | Areca Palm  |
| 28          | 60       | medium | Snake Plant |

---

## 🧠 Machine Learning Workflow

1. **Create dataset** using pandas
2. **Encode** categorical columns (`light`, `plant`) using `LabelEncoder`
3. Separate **features (X)** and **label (y)**
4. Split into **training** and **test** data
5. Train a **RandomForestClassifier**
6. Predict the plant based on new input
7. Convert encoded output back to plant name
8. Use **GPT-2** to generate an explanation

---

## 💻 Technologies Used

* **Python**
* **Pandas**
* **NumPy**
* **Scikit-learn**

  * LabelEncoder
  * RandomForestClassifier
* **HuggingFace Transformers**

  * GPT-2 model for explanation
* **Jupyter Notebook**

---

## ⚙️ How to Run the Project

### **1. Clone the repository**

```bash
git clone https://github.com/archita9/Intelligent-plant-recommendation-system.git
cd Intelligent-plant-recommendation-system
```

### **2. Install dependencies**

```bash
pip install pandas numpy scikit-learn transformers torch
```

### **3. Open the Jupyter Notebook**

```bash
jupyter notebook
```

Open:

```
Intelligent plant recommendation system.ipynb
```

### **4. Run all cells**

The notebook will:

* Train the model
* Predict a plant
* Generate a natural language explanation

---

## 🪴 Example Output

**Input:**

* Temperature = 30
* Humidity = 60
* Light = medium

**Prediction:**

```
Snake Plant
```

**Explanation (GPT-2 generated):**

> “Snake Plant can survive with low to medium light and moderate humidity, which makes it great for indoor conditions…”

*(Actual text varies since GPT-2 generates dynamically.)*

---

## 📌 Future Improvements

* Use a larger real-world indoor plant dataset
* Deploy with a simple web app (Flask / Streamlit)
* Try more ML models (XGBoost, SVM)
* Use a better text model (GPT-Neo, LLaMA)
* Add images of plants for reference



Just tell me **"add extra files"** or **"structure my project"**.
