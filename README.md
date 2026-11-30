# Project-Archive

An internal inventory tracker. Track SKUs, monitor stock levels, log sample orders, and export records to CSV for Excel / SharePoint workflows.

Built with vanilla **JavaScript**, **HTML**, and **CSS** — no frameworks, no dependencies.

---

## 🖌️ The Initial Design

**Key:** Keep it simple to use. No distractions.

![Design Board](assets/designboard.png)

## 🔐 Login & Session

Simple login screen with a persistent session — stay logged in across visits via browser local storage, and log out anytime from the dashboard menu.

**Demo:** sign in with any credentials to reach the dashboard.

![Login demo](assets/gifs/Login.gif)

---

## 📊 Dashboard Stats

Live summary cards at the top of the dashboard, recalculated automatically on every change:

- **Total Items** — sum of stock across all records
- **Orders** — count of items flagged as sample orders
- **Categories** — number of unique product categories

---

## 🔍 Search

Instant client-side filtering across SKU, product name, category, and status — no button click needed. Perfect for quickly finding one SKU in a large list.

![Search demo](assets/gifs/Search.gif)

---

## ➕ Add Item

Log new inventory or samples through a modal form with SKU, product name, category, quantity, and status. New entries appear instantly in the table and stats.

![Add item demo](assets/gifs/AddItem.gif)

---

## 🧾 Make an Order

Select multiple items from inventory with quantities in one place to create a sample or stock order in a single step.

---

## 🗑️ Remove Items

Delete outdated or incorrect records directly from the logs table — stats update immediately.

---

## 📤 Export to CSV

Download the full inventory as a CSV file, ready to drop into Excel or import into SharePoint lists — mimicking the real business workflow this tool supports.

![Export demo](assets/gifs/Excel.gif)

---

## 🛠️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | HTML5, CSS3, Vanilla JavaScript     |
| State      | In-memory data + local storage      |
| Data I/O   | Client-side CSV generation          |

## 🚀 Getting Started

No build step required. Clone the repo and open `index.html` in your browser:

```bash
git clone https://github.com/malachiperrin/Project-Archive.git
```
