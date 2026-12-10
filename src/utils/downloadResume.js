import { DEVELOPER_INFO } from "../data/portfolioData";

export async function handleResumeDownload(e) {
    if (e) e.preventDefault();

    try {
        const response = await fetch(DEVELOPER_INFO.resumeUrl, { method: "HEAD" });
        const contentType = response.headers.get("content-type") || "";

        // Check if the real PDF exists in /public/Mo-Imran-Resume.pdf
        if (response.ok && contentType.includes("application/pdf")) {
            const link = document.createElement("a");
            link.href = DEVELOPER_INFO.resumeUrl;
            link.download = "Mo Imran.pdf";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            return;
        }
    } catch {
        // Fallback if PDF file is not found yet
    }

    alert(
        "CV file 'Mo Imran.pdf' abhi 'public/' folder mein nahi mili!\n\nPlease apni PDF file ko copy karke:\nC:\\Users\\imran\\Desktop\\Portfolio\\imran-portfolio\\public\\Mo-Imran-Resume.pdf\npar paste karein."
    );
}