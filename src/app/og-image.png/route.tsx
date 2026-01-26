import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: 60,
            left: 60,
            width: 200,
            height: 200,
            borderRadius: "50%",
            border: "2px solid rgba(59, 130, 246, 0.2)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 60,
            right: 60,
            width: 150,
            height: 150,
            borderRadius: "50%",
            border: "2px solid rgba(59, 130, 246, 0.15)",
          }}
        />

        {/* Main content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 80px",
          }}
        >
          {/* Icon/symbol */}
          <div
            style={{
              fontSize: 64,
              marginBottom: 24,
            }}
          >
            ⚖️
          </div>

          {/* Title */}
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: "#ffffff",
              marginBottom: 16,
              lineHeight: 1.1,
            }}
          >
            Supreme Court Quiz
          </div>

          {/* Subtitle */}
          <div
            style={{
              fontSize: 36,
              color: "#94a3b8",
              marginBottom: 32,
            }}
          >
            How Would You Have Decided?
          </div>

          {/* Description */}
          <div
            style={{
              fontSize: 24,
              color: "#64748b",
              marginBottom: 40,
            }}
          >
            Test your judicial reasoning on 160+ landmark cases
          </div>

          {/* CTA Button */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#3b82f6",
              color: "#ffffff",
              fontSize: 24,
              fontWeight: 600,
              padding: "16px 48px",
              borderRadius: 30,
            }}
          >
            Take the Quiz
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            position: "absolute",
            bottom: 32,
            fontSize: 18,
            color: "#475569",
          }}
        >
          scotus-quiz.vercel.app
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
