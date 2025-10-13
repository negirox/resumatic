# Resumatic - The AI-Powered Resume Builder

Resumatic is a modern, intuitive resume builder that helps you create professional and visually appealing resumes with ease. Built with Next.js and leveraging the power of AI, it offers real-time previews, extensive customization, and multiple export options to streamline your job application process.

![Resumatic Screenshot](https://storage.googleapis.com/aifire.co/images/yLgVAnJcQb.png)

## ✨ Features

- **Real-Time Preview**: See your resume update instantly as you type.
- **Multiple Professional Templates**: Choose from a variety of templates including Modern, Professional, Clean, Creative, and Minimalist.
- **Dynamic Customization**:
    - Change accent colors to match your personal brand.
    - Select from a range of professional fonts.
- **Light & Dark Mode**: A beautiful and comfortable UI, day or night.
- **Comprehensive Sections**: Includes all essential resume sections:
    - Personal Information
    - Summary / Objective
    - Work Experience
    - Education
    - Skills
    - Projects
    - Certifications & Awards
- **Export Options**: Download your finished resume as a high-quality **PDF** or an editable **DOCX** file.
- **Local Storage Persistence**: Your progress is automatically saved in your browser, so you can pick up right where you left off.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **State Management**: React Context API
- **PDF Export**: `jspdf` & `html2canvas`
- **DOCX Export**: `html-to-docx`
- **Icons**: `lucide-react`
- **AI (Future)**: [Genkit](https://firebase.google.com/docs/genkit)

## 🚀 Getting Started

To get the project up and running on your local machine, follow these simple steps.

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation & Running

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd resumatic-project
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## 📂 Project Structure

```
.
├── src
│   ├── app/                # Main Next.js pages and layout
│   ├── components/
│   │   ├── resumatic/      # Core application components (Header, Form, Preview)
│   │   │   ├── form-sections/ # Individual form tabs
│   │   │   └── templates/     # Resume template components
│   │   └── ui/             # ShadCN UI components
│   ├── contexts/           # React Context for state management
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions, types, and initial data
│   └── ai/                 # (Future) Genkit AI flows and configuration
├── public/                 # Static assets
└── tailwind.config.ts      # Tailwind CSS configuration
```

## 🤝 Contributing

Contributions are welcome! If you have suggestions for improvements or new features, feel free to open an issue or submit a pull request.
