# Bharat Vote Assistant 🇮🇳

## 1. Project Overview
Bharat Vote Assistant is a production-ready AI-powered web application designed to assist Indian voters. It focuses primarily on the **Lok Sabha (Parliamentary) Elections** and **Tamil Nadu State Elections**. The assistant provides instant guidance on voting procedures, registration steps, and required documentation, while also helping users locate their nearest polling stations.

## 2. Vertical: Elections Assistant
The application serves as a digital bridge between the Election Commission of India's (ECI) complex guidelines and the common citizen, simplifying democratic participation through an intuitive chat interface.

## 3. Approach and Architecture
- **Frontend**: Built with **React 19** and **Tailwind CSS**. It uses a responsive, mobile-first design with a "Technical Dashboard" aesthetic inspired by national colors.
- **Backend**: A **Node.js + Express** server handles API requests. It integrates the **Google Gemini API** for intelligent responses and provides a robust fallback logic system.
- **Real-time Interaction**: Messages are processed as JSON via a secure `POST /chat` endpoint.
- **Testing**: Core assistant logic is verified using **Vitest** for reliability.
- **Security**: API keys are managed exclusively via server-side environment variables (`GEMINI_API_KEY`), ensuring no frontend exposure.

## 4. Google Services Used
"This application integrates Google Gemini API for AI-powered responses and Google Maps for location-based services."
- **Google Gemini AI**: Utilizes the `gemini-3.1-flash-lite-preview` model for advanced natural language understanding and response generation.
- **Google Maps**: Embedded interactive map localized to Tamil Nadu polling stations to help voters visualize their voting locations.

## 5. Official Data Sources
The assistant is trained and programmed to reference:
- **ECINET / ECI**: https://voters.eci.gov.in/
- **Election Commission of India**: https://eci.gov.in/
- **CEO Tamil Nadu**: https://www.elections.tn.gov.in/

## 6. Testing Explanation
The project includes a comprehensive test suite in `/test/logic.test.ts`. These tests verify:
- Accurate keyword-based fallback responses.
- Correct handling of first-time voter queries.
- Proper identification of required documentation.
- Regional specificity for Tamil Nadu queries.

## 7. Assumptions
- Users have access to the internet.
- The `GEMINI_API_KEY` is provided in the environment.
- The application is intended for informational purposes and encourages users to verify final details at official ECI portals.

---
**Powered by Google Gemini AI**
