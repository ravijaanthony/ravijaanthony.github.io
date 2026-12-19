/* ===== EDIT THIS FILE — your details, About data and Work projects live here ===== */
window.PROFILE = {
  // ---------- Your details ----------
  name: "Ravija Vitharana",
  role: "Software Engineer",
  email: "ravijaanthony@gmail.com",
  // availability: "Booking new projects from Month Year.",
  liUrl: "https://www.linkedin.com/in/ravijaanthony",
  liHandle: "in/ravijaanthony",
  ghUrl: "https://github.com/ravijaanthony",
  ghHandle: "@ravijaanthony",
  // phone: "+00 000 000 0000",
  photo: "me.jpeg",
  photoPos: "50% 20%",
  tint: true,
  tintStrength: 0.5,

  // ---------- Editable content ----------
  content: {
    // ---------- About ----------
    about: {
      statement:
        // "[A short statement about how you work and what you care about.]",
        "Hi 👋I work with AI and I do coffee",
      intro:
        "I enjoy working with AI and currently I work with LLMs coding and managing scalable applications.",
      skills: ["TypeScript", "Using LLMs", "Java", "Machine Learning", "Python", "Playwright"],
      roles: [
        /* {
          period: "[2022 – 2023]",
          title: "[Freelance designer]",
          company: "[Self employed]",
          summary:
            "[One or two sentences on what you owned in this role and who you worked with.]",
          outcome:
            "[What changed because of your work. Use a number if you have one.]",
          products: [
            "[Product or project one]",
            "[Product or project two]",
            "[Product or project three]",
          ],
          commitments: [
            "[A responsibility you held]",
            "[A standard or practice you introduced]",
            "[A team or group you supported]",
          ],
          tools: ["[Tool one]", "[Tool two]", "[Tool three]", "[Tool four]"],
        }, */
        {
          period: "2026 – Now",
          title: "Intern IT",
          company: "Ministry of Science and Technology",
          summary:
            // "[One or two sentences on what you owned in this role and who you worked with.]",
            "Working in the IT department, helping in the technical and software troubleshooting",
          outcome:
            // "[What changed because of your work. Use a number if you have one.]",
            "Currently helping with the techincal based things",
          products: ["Nothing much for now in projects"],
          commitments: ["Hardware troubleshooting", "Software audits"],
          tools: ["Office 365", "ChatGPT"],
        },
        {
          period: "June 2024 – Dec 2024",
          title: "Intern Software Developer",
          company: "SkyTech Engineering",
          summary:
            // "[One or two sentences on what you owned in this role and who you worked with.]",
            "I worked with ESP32 and other Arduino components in this internship. And I also developed a Flutter Android application connecting ESP32 via MQTT over the internet",
          outcome:
            // "[What changed because of your work. Use a number if you have one.]",
            "The company received a finished product that they can use.",
          products: [
            "A Flutter application that's connected to an ESP32 via MQTT for water level, tempreture, water pH levels",
          ],
          commitments: [
            "I was responsible for ESP32 based hardware programming and configuring to the backend and implementing the updates to work through the backend to frontend",
          ],
          tools: ["MQTTX", "Arduino IDE", "VSCode", "ESP32"],
        },
      ],
    },
    // ---------- Work ----------
    work: {
      projects: [
        /*{
            title: "[Brand identity]",
            kind: "Identity",
            year: "[YEAR]",
            listSummary:
              "[One sentence on the problem you solved, your role and the result.]",
            listLearned: "[One thing you would do differently next time.]",
            summary: "[One sentence on what it is and who it was for.]",
            role: "[Your role]",
            timeline: "[Month Year to Month Year]",
            tools: "[Tool, tool, tool]",
            type: "[Identity]",
            problem:
              "[
              [What was not working, and for whom? Two or three sentences.],
              [....],
              ]",
            action:
              "[Your part in it: the decisions you made, what you tried and what you built.]",
            result:
              "[What changed. Use a real number if you have one, or say what people said or did.]",
            learned: "[What you would do differently next time.]",
          },*/
        {
          title: "PixelMockup",
          kind: "Device Mockup Composer",
          github: "https://github.com/PixelMockup/PixelMockup",
          year: "2026",
          listSummary:
            "Built a browser-based device mockup editor that lets users arrange multiple device frames on a shared artboard, preview websites, customize layouts, and export polished product mockups.",
          listLearned:
            "I would further improve the editor's performance with larger artboards and more complex compositions, while expanding cross-browser testing and optimizing the website capture pipeline.",
          summary:
            "A web-based device mockup composition tool designed to help developers and designers create polished product presentations by arranging device frames, adding screenshots or website previews, and exporting customized mockups.",
          role: "Full-Stack Developer",
          timeline: "Jul 2026 to Oct 2026",
          tools:
            "React 19, TypeScript, Vite 8, CSS, Node.js, Playwright, Vitest, Testing Library, Docker, GitHub Actions, Vercel",
          type: "Developer Tool",
          problem:
            "Creating professional device mockups for websites, applications, portfolios, and README files often requires switching between multiple design tools and manually positioning device frames and screenshots. Developers need a straightforward way to present their work across different screen sizes without spending time on repetitive mockup composition. The goal was to build an accessible browser-based editor that brings device arrangement, website previews, and mockup exporting into a single workspace.",
          action:
            "Designed and developed a browser-based device mockup editor using React 19, TypeScript, and Vite. Built a shared artboard where users can place and arrange multiple device frames, apply layout presets, and use snap guides for precise positioning. Implemented screenshot uploads and local website capture using Playwright and Chromium, allowing public websites to be rendered onto device screens. Developed a live iframe preview with a server-side proxy for production environments, alongside a screenshot-based capture workflow for local development and Docker deployments. Implemented selection controls, theme switching, device configuration, and image export functionality. Added a live user presence indicator through a serverless API, with local middleware support during development. Established automated unit, component, accessibility, and end-to-end testing using Vitest, Testing Library, Playwright, and axe. Also configured Lighthouse CI, GitHub Actions, and Docker-based deployment.",
          result:
            "Delivered a functional device mockup composition platform that allows users to create multi-device presentations on a shared artboard. The application supports device arrangement, layout presets, snap guides, screenshot uploads, website previews, theme customization, and mockup exports. Implemented separate local and production website-preview workflows, automated accessibility and browser testing, and deployment through Vercel or Docker.",
          learned:
            "I gained practical experience building interactive browser-based editors, managing complex React component state, integrating browser automation with Playwright, and handling website previews through local and server-side infrastructure. I also developed a deeper understanding of accessibility testing, CI workflows, containerized deployment, and the differences between local development capabilities and production serverless environments. If I revisited the project, I would focus on optimizing rendering for larger compositions, improving browser compatibility, and introducing more advanced editing capabilities.",
        },
        {
          title: "Maze Traversal",
          kind: "Finding optimal paths",
          github: "https://github.com/ravijaanthony/Maze-Traversal",
          year: "2024",
          listSummary:
            "Developed a Java-based maze-solving application using the A* search algorithm to find optimal paths through mazes containing obstacles and variable-cost icy surfaces.",
          listLearned:
            "I would improve the separation of the pathfinding logic from maze input and visualization, making the application easier to test, extend, and maintain.",
          summary:
            "A Java application that applies the A* pathfinding algorithm to solve grid-based mazes efficiently, finding the shortest path between a starting point and a destination while accounting for obstacles and traversal costs.",
          role: "Student Software Developer",
          timeline: "Jun 2024 to Jul 2024",
          tools: "Java, A* Search Algorithm, Heuristic Function",
          type: "Systems",
          problem:
            "Finding an efficient route through a maze becomes challenging when certain cells are blocked or have different traversal costs. A simple traversal strategy may explore unnecessary paths or fail to account for the cost of moving through different terrain. The goal was to develop a solution that could identify an optimal route from a starting point to a destination while navigating these constraints.",
          action:
            "Implemented a maze traversal solution in Java using the A* search algorithm. Represented the maze as a 2D grid, with distinct cells for the starting point, destination, obstacles, and traversable icy surfaces. Used heuristic-based pathfinding, with Manhattan or Euclidean distance, to guide the search toward the destination while considering traversal costs. Also supported loading customizable maze configurations from text files.",
          result:
            "Built a working maze-solving application capable of finding the shortest path from the starting point to the destination while navigating obstacles and variable-cost terrain. The project demonstrated how heuristic-based search can make pathfinding more efficient in grid-based environments.",
          learned:
            "I learned how heuristic functions influence pathfinding efficiency and how movement costs affect route selection. If I revisited the project, I would introduce automated test cases, benchmark different heuristic strategies, and improve the separation between maze parsing and the pathfinding algorithm.",
        },
        {
          title: "Weather Dashboard",
          kind: "iOS Mobile Application",
          github: "https://github.com/ravijaanthony/WeatherDashboard",

          year: "2026",
          listSummary:
            "Developed a weather dashboard that integrates weather data APIs to provide users with accessible weather information through an interactive interface.",
          listLearned:
            "I would improve API error handling, loading states, and data caching to make the application more reliable and responsive.",
          summary:
            "An iOS weather dashboard designed to help users search for locations and view weather conditions through a simple and intuitive interface.",
          role: "Student iOS Developer",
          timeline: "Dec 2025 to Jan 2026",
          tools: "Swift, Weather API",
          type: "Mobile Application",
          problem:
            "Accessing weather information across different locations can involve navigating multiple sources and interfaces. Users need a straightforward way to retrieve relevant weather conditions without unnecessary complexity. The goal was to build a centralized dashboard that presents weather information in an accessible and understandable format.",
          action:
            "Designed and developed a weather dashboard with an interactive user interface. Integrated a weather API to retrieve and process weather information, dynamically displaying the results based on user input. Focused on organizing weather data into a clear layout and creating an intuitive experience for searching and viewing weather conditions.",
          result:
            "Delivered a functional weather dashboard that allows users to retrieve weather information for their selected locations through a centralized interface. The project provided practical experience in API integration, Swift UI, and dynamic user interface development.",
          learned:
            "I learned how to integrate external APIs, handle asynchronous data, and dynamically update interface components to Swift. If I revisited the project, I would introduce better caching, more comprehensive error handling, and automated tests to improve reliability and maintainability.",
        },
        {
          title: "Breast Cancer Prediction",
          kind: "Cancer predicion",
          github: "https://github.com/ravijaanthony/breast_cancer_ml",

          year: "2024",
          listSummary:
            "Developed a machine learning project to classify breast cancer cases as benign or malignant using diagnostic data and predictive modelling techniques.",
          listLearned:
            "I would place greater emphasis on model interpretability, feature selection, and evaluating false negatives to better understand the limitations of medical classification models.",
          summary:
            "A machine learning project that explores how classification algorithms can analyze diagnostic features and distinguish between benign and malignant breast cancer cases.",
          timeline: "Student Machine Learning Developer",
          tools: "Python, Pandas, NumPy, Scikit-learn, Matplotlib",
          type: "Machine Learning",
          problem:
            "Analyzing diagnostic data involves identifying patterns across multiple features that may be difficult to interpret manually. The project explored how machine learning could use these features to classify breast cancer cases into benign and malignant categories. The objective was to build and evaluate predictive models using a structured dataset.",
          action:
            "Worked with breast cancer diagnostic data, applying data preprocessing and exploratory data analysis to understand the dataset and prepare features for modelling. Developed machine learning classification models to identify patterns associated with benign and malignant cases. Evaluated model performance using classification metrics to understand prediction quality and compare results.",
          result:
            "Developed a machine learning classification solution that demonstrates how diagnostic features can be used to distinguish between benign and malignant cases. The project provided practical experience in data preprocessing, model development, and evaluating predictive performance.",
          learned:
            "I gained experience with the end-to-end machine learning workflow, from understanding and preparing datasets to training and evaluating classification models. If I revisited the project, I would focus more on explainable AI, cross-validation, and reducing false negatives through careful model evaluation.",
        },
        {
          title: "Automated CV Processing Pipeline",
          kind: "CV Processing",
          github: "https://github.com/ravijaanthony/cv_pipeline",

          year: "2026",
          listSummary:
            "Built a full-stack recruitment automation system that processes candidate CVs, extracts information, organizes applicant records, and sends automated confirmation emails.",
          listLearned:
            "I would introduce more robust file validation, background job processing, and better error handling to improve reliability when handling large volumes of CV submissions.",
          summary:
            "A full-stack recruitment automation platform designed to streamline CV collection and candidate data management by integrating document processing with Google Workspace services.",
          role: "Student Full-Stack Developer",
          timeline: "Mar 2025 to Mar 2026",
          tools:
            "React 19 + Vite, TypeScript, Axios, Vanila CSS, Node.js, Express, Multer (Memory Storage), pdf-parser, Google Drive API, Google Sheets API, Nodemailer, Node-schedule, Docker, Vercel, Render",
          type: "Web Application",
          problem:
            "Manually handling candidate applications involves downloading CVs, reviewing documents, organizing applicant information, and sending confirmation emails. These repetitive tasks can become time-consuming and make recruitment administration difficult to manage efficiently. The goal was to automate the initial CV processing workflow and centralize candidate information.",
          action:
            "Developed a full-stack application using React and TypeScript for the frontend and Node.js with Express for the backend. Implemented document uploads using Multer with memory storage and integrated pdf-parse and Mammoth to extract text from PDF and DOCX files. Connected the backend to Google Drive API to store original CV documents and Google Sheets API to organize extracted candidate information. Integrated Nodemailer to automatically send confirmation emails after successful submissions. Used Docker to containerize the backend for deployment.",
          result:
            "Delivered an end-to-end CV processing workflow that automates document collection, candidate information extraction, file storage, spreadsheet record management, and email confirmations. The application reduces repetitive administrative steps and provides a centralized process for handling incoming candidate applications.",
          learned:
            "I gained practical experience integrating third-party APIs, handling different document formats, managing file uploads, and building a full-stack application. If I revisited the project, I would implement asynchronous background processing for document extraction, stronger validation and retry mechanisms, and more comprehensive logging to improve reliability and scalability.",
        },
        {
          title: "Kapruka Malli",
          kind: "AI Shopping Concierge",
          github: "https://github.com/ravijaanthony/kaprukamalli",
          year: "2026",
          listSummary:
            "Built a chat-first AI shopping concierge that integrates Kapruka's product catalog and order tracking tools to deliver personalized gift recommendations, product discovery, cart management, and conversational shopping.",
          listLearned:
            "I would invest more time in evaluating multilingual intent recognition, testing AI tool-calling edge cases, and improving the reliability of conversational workflows across different language inputs.",
          summary:
            "An AI-powered conversational shopping assistant built for the Kapruka Agent Challenge 2026, designed to simplify online shopping through personalized product discovery, gift recommendations, cart management, and order tracking.",
          role: "AI Engineer",
          timeline: "June 2026 to Jul 2026",
          tools:
            "Next.js, React 19, TypeScript, Tailwind CSS, Gemini API, Groq API, Kapruka MCP, MongoDB, Docker",
          type: "AI Application",
          problem:
            "Traditional e-commerce experiences require users to navigate product catalogs, apply filters, compare options, and manage separate checkout and order-tracking workflows. Finding suitable gifts can be particularly challenging when users have specific recipients, occasions, and budgets in mind. The goal was to create a conversational shopping experience that understands user intent and brings product discovery, recommendations, cart management, and order tracking into a single interface.",
          action:
            "Designed and developed a full-screen conversational shopping application using Next.js, React, and TypeScript. Integrated Kapruka's Model Context Protocol (MCP) server to connect the assistant with real product search, product information, and order-tracking tools. Implemented an AI-powered concierge using Gemini and Groq models, supported by local intent recognition and fallback logic. Developed a needs-based gift recommendation workflow that considers recipients, occasions, and budgets, alongside product ranking and personalized explanations. Built interactive product carousels, cart management, and a multi-step checkout experience that prepares orders and redirects users to Kapruka for payment. Also implemented multilingual language mirroring for English, Singlish, Sinhala, and Tamil/Tanglish, as well as chat persistence, Google authentication, and MongoDB-based cross-device synchronization.",
          result:
            "Delivered a functional AI shopping concierge that transforms traditional product browsing into a conversational experience. Users can discover products, receive personalized gift recommendations, manage shopping carts, prepare checkout, and track orders through a unified chat interface. The project demonstrated how AI models, MCP-based tool integrations, and modern web technologies can work together to build a more accessible and personalized e-commerce experience.",
          learned:
            "I gained practical experience building AI-powered applications, integrating external tools through MCP, designing conversational workflows, and managing persistent user state. I also explored multilingual intent recognition, model fallback strategies, and the challenges of making AI interactions reliable in real-world applications. If I revisited the project, I would focus on more extensive multilingual evaluation, automated end-to-end testing, and improved observability of AI tool interactions.",
        },
        {
          title: "Java Concurrency Systems",
          kind: "Concurrecy System",
          github: "https://github.com/ravijaanthony/Java_Concurrency",
          year: "2025",
          listSummary:
            "Explored and implemented Java concurrency concepts to understand multithreaded execution, thread synchronization, and safe management of shared resources.",
          listLearned:
            "I would include more practical benchmarking and stress-testing scenarios to compare different concurrency approaches and identify synchronization bottlenecks.",
          summary:
            "A Java project focused on exploring concurrency and multithreading concepts, demonstrating how multiple threads can execute tasks while maintaining data consistency and thread safety.",
          role: "Student Software Engineer",
          timeline: "Dec 2025",
          tools: "Java JDK 21",
          type: "Simulation",
          problem:
            "Traditional sequential execution can limit application responsiveness and throughput when multiple independent tasks need to be processed. However, introducing multiple threads creates challenges such as race conditions, shared resource conflicts, and unpredictable execution order. This project explores how Java concurrency mechanisms can be used to manage simultaneous execution while maintaining program correctness.",
          action:
            "Explored Java's multithreading capabilities by working with thread creation, Runnable implementations, and concurrent task execution. Investigated synchronization techniques and thread-safe resource management to understand how shared data can be accessed safely by multiple threads. Practiced concurrency patterns and Java concurrency utilities to understand thread coordination, execution control, and the challenges of parallel processing.",
          result:
            "Developed practical Java concurrency examples demonstrating multithreaded execution and techniques for managing shared resources. The project strengthened my understanding of thread lifecycle management, synchronization, and the foundations of building reliable concurrent applications.",
          learned:
            "I developed a deeper understanding of how concurrent programs execute and how synchronization affects thread safety and performance. If I revisited the project, I would introduce more complex producer-consumer scenarios, automated concurrency tests, and performance comparisons between different thread management strategies.",
        },
        // {
        //   title: "ASCII Art Clock",
        //   kind: "System Clock",
        //   year: "2026",
        //   listSummary:
        //     "Developed a customizable KDE Plasma 6 clock widget featuring a pop-up calendar, configurable date and time displays, and multiple retro ASCII-inspired desktop clock visualizations.",
        //   listLearned:
        //     "I would improve the widget's modularity and expand its testing across different KDE Plasma configurations, display environments, and panel layouts.",
        //   summary:
        //     "A customizable desktop clock widget for KDE Plasma 6 that combines practical time and calendar functionality with retro-inspired ASCII visualizations and extensive display customization.",
        //   role: "[Your role]",
        //   timeline: "Jun 2026",
        //   tools: "[QML, Qt, KDE Plasma 6, JavaScript, Plasma Applet API]",
        //   type: "[Systems]",
        //   problem:
        //     "The default desktop clock offers limited opportunities for personalization and creative time visualization. Users who want more control over how date and time information appears need additional customization options beyond conventional clock layouts. The goal was to create a desktop widget that combines everyday clock functionality with customizable retro-inspired visual styles.",
        //   action:
        //     "Developed a KDE Plasma 6 widget using QML and the Plasma Applet framework. Implemented a configurable panel clock with customizable date and time formats, separators, font families, sizes, weights, colors, and optional seconds. Built an interactive pop-up monthly calendar accessible by clicking the panel clock. Developed a separate desktop display experience featuring multiple visualization styles, including Nixie, Flip Clock, Matrix Rain, Day Progress Bar, Word Clock, 16-Segment, and Dot Matrix. Implemented configuration options that adapt depending on whether the widget is placed on the desktop or in a panel, with independent settings for each widget instance.",
        //   result:
        //     "Created a functional KDE Plasma 6 widget that provides both a customizable panel clock with an interactive calendar and a collection of retro-inspired desktop clock visualizations. The project delivers a flexible desktop personalization experience with configurable typography, colors, time formats, and display styles.",
        //   learned:
        //     "I gained practical experience developing desktop widgets using QML and integrating applications with the KDE Plasma ecosystem. I learned how to manage widget configuration, create interactive desktop components, work with date and time formatting, and adapt interfaces to different placement contexts. If I revisited the project, I would focus on improving component reusability, expanding automated testing, and validating behavior across a wider range of desktop configurations.",
        // },
        {
          title: "Train Seat Booking System",
          kind: "Non-overlapping seat booking",
          github: "https://github.com/ravijaanthony/STSBookingSystem",
          year: "2026",
          listSummary:
            "Designed and developed a segment-based train reservation system that allows multiple passengers to book the same physical seat for non-overlapping journey segments while maintaining concurrency-safe seat allocation.",
          listLearned:
            "I would further strengthen the system with load testing under realistic booking traffic, improved observability, and more extensive testing of concurrent booking and waitlist scenarios.",
          summary:
            "A full-stack train seat reservation system for Sri Lanka's Colombo Fort–Badulla railway line that optimizes reserved seat utilization by allowing different passengers to book the same seat for separate, non-overlapping journey segments.",
          role: "Software Engineer",
          timeline: "Jul 2026 to Aug 2026",
          tools:
            "Python, FastAPI, SQLAlchemy, PostgreSQL 16, React, Vite, TypeScript, Docker, Docker Compose, Pytest, Vitest",
          type: "Systems",
          problem:
            "Traditional train reservation systems can keep a reserved seat unavailable for an entire journey even when a passenger only travels a portion of the route. This results in underutilized seating capacity, prevents other passengers from reserving seats on non-overlapping segments, and creates unnecessary booking restrictions. The goal was to design a reservation system that maximizes seat utilization while maintaining data integrity and preventing conflicting bookings under concurrent requests.",
          action:
            "Designed and implemented a full-stack segment-based reservation system using FastAPI, SQLAlchemy, PostgreSQL, and React with TypeScript. Developed a segment occupancy model using canonical half-open station intervals to determine whether seat reservations overlap, allowing adjacent journey segments to share the same physical seat. Implemented concurrency-safe booking using PostgreSQL transactions, SELECT FOR UPDATE row locking, and GiST exclusion constraints to prevent conflicting reservations even under simultaneous requests. Built distance-based fare calculation, configurable train layouts and station data, and an interactive seat map that displays availability for selected journey segments. Also implemented booking cancellation, reference-based lookup, FIFO waitlisting with automatic conversion after cancellations, and an administrative dashboard with occupancy heatmaps, revenue metrics, and simulated passenger demand scenarios. Containerized the application using Docker Compose and developed automated backend and frontend tests.",
          result:
            "Delivered a working train reservation platform that supports multiple non-overlapping bookings for the same physical seat across a single train journey. Implemented database-level protection against overlapping reservations, allowing only one conflicting booking to succeed under concurrent requests. Added seat availability visualization, automated waitlist conversion, booking management, and administrative occupancy and revenue analytics. The system demonstrates how segment-based resource allocation can improve reserved seating utilization compared with conventional whole-journey seat locking.",
          learned:
            "I gained practical experience designing concurrency-safe backend systems, implementing database-level integrity constraints, and managing transactional operations under simultaneous requests. I developed a deeper understanding of PostgreSQL range types, GiST exclusion constraints, row-level locking, and the challenges of testing real concurrency. If I revisited the project, I would focus on realistic load testing, performance profiling, distributed observability, and expanding automated testing around complex booking and cancellation scenarios.",
        },
        {
          title: "Point Proven",
          kind: "AI Applications",
          github: "https://github.com/Lamatic/AgentKit/tree/main/kits/point-proven",
          year: "2026",
          listSummary:
            "Built an AI-powered research platform that indexes multiple web sources and generates citation-backed briefs highlighting key claims, conflicting perspectives, consensus, and cross-source themes.",
          listLearned:
            "I would invest more time in evaluating retrieval quality, handling conflicting or low-quality sources, and building automated evaluation pipelines to measure citation accuracy and synthesis reliability.",
          summary:
            "An AI-powered research and debate analysis platform that transforms curated collections of public web articles into structured, citation-backed research briefs using retrieval-augmented generation and multi-source LLM synthesis.",
          role: "AI Engineer",
          timeline: "Jul 2026 to Aug 2026",
          tools:
            "Next.js, React, TypeScript, Tailwind CSS, Lamatic AI, Firecrawl, Gemini 2.5 Flash Lite, Vector Database",
          type: "Citation-Backed Research Briefs",
          problem:
            "Researching complex topics often requires reading multiple articles, comparing different perspectives, identifying conflicting claims, and determining where sources agree. Traditional AI summarization tools tend to summarize individual documents without systematically connecting evidence across sources or reliably preserving citations. The goal was to build a research platform that could process multiple articles and generate structured, evidence-grounded briefs that make disagreements, consensus, and important themes easier to understand.",
          action:
            "Designed and developed a full-stack research application using Next.js, React, and TypeScript, powered by two interconnected Lamatic AI workflows. Built an article indexing pipeline using Firecrawl to scrape public URLs, recursively chunk article content, generate embeddings, and store indexed content and metadata in a shared vector database. Developed a separate synthesis pipeline that performs semantic vector search, groups and ranks retrieved content by source, removes duplicate chunks, and passes relevant evidence to Gemini 2.5 Flash Lite for structured research synthesis. Implemented strict citation requirements through system prompts and custom post-processing logic that validates citation references against indexed sources, removes invalid citations, and reconstructs the final source list. Designed a research interface with source URL validation, preset research templates, digest visualization, contradiction comparisons, consensus points, and individual article summaries. Also implemented SSRF-safe URL validation, asynchronous workflow orchestration, response handling, and error management through Lamatic's SDK.",
          result:
            "Delivered a full-stack research platform capable of transforming curated web articles into structured, citation-backed research briefs. The system identifies key claims, cross-source contradictions, shared consensus points, recurring themes, and individual article summaries. Implemented citation validation and source reconstruction to improve traceability between generated claims and their supporting articles. The application provides an integrated workflow for adding sources, indexing research material, and generating evidence-grounded analytical briefs.",
          learned:
            "I gained practical experience designing multi-stage RAG pipelines, integrating web scraping and vector databases, and building LLM workflows that prioritize source attribution and structured outputs. I developed a deeper understanding of retrieval ranking, document chunking, context aggregation, citation validation, and the challenges of preventing unsupported claims in AI-generated research. If I revisited the project, I would introduce automated citation-grounding evaluations, retrieval benchmarking, more sophisticated source credibility assessment, and broader testing across different research domains.",
        },
        {
          title: "LumiSign",
          kind: "Optimized Sign Language recognition",
          github: "https://github.com/ravijaanthony/LumiSign",

          year: "2026",
          listSummary:
            "Developed a full-stack Indian Sign Language recognition application combining MediaPipe Holistic, video enhancement, and a Transformer-based deep learning model to classify sign gestures, with a focus on improving robustness in low-light environments.",
          listLearned:
            "I would expand the gesture dataset, improve generalization across different signers and lighting conditions, and introduce more extensive real-world evaluation to move beyond isolated gesture classification toward continuous sign language recognition.",
          summary:
            "A full-stack Indian Sign Language recognition application that processes webcam recordings and uploaded videos through a computer vision pipeline, extracting body and facial landmarks before using a Transformer model to classify gestures into English labels.",
          role: "Full-Stack Developer & Machine Learning Engineer",
          timeline: "Dec 2025 to March 2026",
          tools:
            "Python, PyTorch, Transformers, MediaPipe Holistic, OpenCV, FastAPI, React, Vite, TypeScript, Scikit-Learn, XGBoost",
          type: "Machine Learning",
          problem:
            "Recognizing sign language from video is challenging because gestures involve coordinated hand movements, body posture, and facial expressions across multiple video frames. Poor lighting conditions can further reduce landmark detection quality and affect recognition reliability. The goal was to develop an end-to-end Indian Sign Language recognition system that incorporates video enhancement and spatial-temporal feature extraction to classify gestures more robustly.",
          action:
            "Designed and developed an end-to-end sign language recognition pipeline using Python, FastAPI, React, and PyTorch. Implemented video preprocessing with brightness enhancement using CLAHE and gamma correction to improve visibility in darker environments. Integrated MediaPipe Holistic to extract 21 landmarks per hand, 33 pose landmarks, and up to 468 facial landmarks from video frames. Developed a landmark-based dataset preparation pipeline, including augmentation, dataset combination, and train/validation/test leakage checks. Implemented a Transformer-based sequence classification model to process temporal landmark sequences and recognize Indian Sign Language gestures. Also explored alternative CNN, LSTM, and XGBoost model implementations. Built a React frontend supporting webcam recording, video uploads, enhanced video previews, translation progress tracking, confidence scores, saved results, prediction history, analytics, and result exports. Integrated the inference pipeline with FastAPI to provide a unified application experience.",
          result:
            "Delivered a full-stack Indian Sign Language gesture recognition application with an integrated video preprocessing, landmark extraction, and Transformer inference pipeline. The system supports three gesture categories: bank, court, and store/shop, accepting both webcam recordings and uploaded videos. Implemented low-light video enhancement, prediction confidence reporting, processing-time measurement, and result management features. The project demonstrates how computer vision, temporal deep learning, and web application engineering can be combined into an accessible sign recognition system.",
          learned:
            "I gained practical experience developing computer vision pipelines, extracting spatial-temporal features, training Transformer-based sequence classification models, and integrating machine learning inference into a full-stack application. I also learned how lighting conditions, dataset quality, landmark extraction, and data leakage can influence model performance. If I revisited the project, I would expand the vocabulary, improve signer-independent evaluation, benchmark different architectures, and investigate continuous gesture recognition and sentence-level translation.",
        },
        {
          title: "BestWeather",
          kind: "Weather Comfort Analytics",
          github: "https://github.com/ravijaanthony/BestWeather",
          year: "2026",
          listSummary:
            "Developed a full-stack weather analytics platform with a custom weighted Comfort Index algorithm that ranks cities based on temperature, humidity, wind speed, and cloudiness using real-time weather data.",
          listLearned:
            "I would introduce configurable comfort preferences, regional and seasonal weighting, and more granular cache invalidation to make the ranking algorithm more adaptable and the data layer more efficient.",
          summary:
            "A full-stack weather analytics application that ranks cities by weather comfort using real-time weather data and a custom deterministic scoring algorithm, helping users identify locations with the most comfortable environmental conditions.",
          role: "Full-Stack Developer",
          timeline: "Aug 2026",
          tools:
            "Next.js 16, React 19, TypeScript, Tailwind CSS 4, Auth0, OpenWeatherMap API, Zod, Vitest, Playwright, Docker, GitHub Actions",
          type: "Systems",
          problem:
            "Traditional weather applications primarily present raw weather measurements or focus on temperature when comparing locations. However, actual outdoor comfort depends on several environmental factors, including humidity, wind speed, and cloudiness. The goal was to develop a system that could evaluate multiple weather parameters through a transparent scoring algorithm and rank cities according to overall weather comfort rather than relying on temperature alone.",
          action:
            "Designed and developed a full-stack application using Next.js 16, React 19, and TypeScript. Implemented a custom Comfort Index algorithm that combines four normalized environmental scores using weighted parameters: temperature (45%), humidity (25%), wind speed (15%), and cloudiness (15%). Integrated the OpenWeatherMap API to retrieve current weather conditions and five-day forecasts for configured cities. Built authenticated API routes for weather data, forecasts, and city rankings, using Auth0 for protected access, email-based multi-factor authentication, and restricted user registration. Implemented Zod-based data validation and Next.js built-in caching with a five-minute cache lifetime to reduce repeated external API requests. Developed an interactive dashboard featuring ranked city listings, comfort-tier filters, sorting controls, expandable city details, five-day weather trends, and dark/light themes. Added unit, integration, component, and end-to-end testing using Vitest and Playwright, alongside a multi-stage Docker build and GitHub Actions workflows.",
          result:
            "Delivered a full-stack weather comfort analytics platform that retrieves real-time weather information, calculates a normalized Comfort Index between 0 and 100, and ranks configured cities based on their overall environmental comfort. Implemented five-day forecast analysis, authenticated API access, data validation, and caching to improve application efficiency. Established automated testing across algorithmic logic, API behavior, UI components, and end-to-end dashboard workflows, with Docker-based deployment support.",
          learned:
            "I gained practical experience designing deterministic scoring algorithms, integrating external weather APIs, implementing secure authentication, and optimizing data fetching through framework-level caching. I also strengthened my understanding of automated testing across multiple application layers and containerized deployment. If I revisited the project, I would introduce adaptive seasonal and regional comfort models, configurable user preferences, more advanced cache invalidation, and additional observability around external API performance.",
        },

        // ---------- Zest ----------
        {
          title: "Zest",
          kind: "Simplified recipe discovery application",
          github: "https://github.com/PixelMockup/PixelMockup",

          year: "2025",
          listSummary:
            // "[One sentence on the problem you solved, your role and the result.]",
            "Developed Zest, an iOS application designed to simplify recipe discovery by helping users explore meals based on their favourite food types; contributed to building the application and delivering an intuitive mobile experience for discovering food inspiration.",
          listLearned:
            "Better understood how to translate user requirements into practical application features.",
          summary:
            "Zest is an iOS recipe discovery application designed for food enthusiasts who want to explore meal ideas and discover recipes based on their personal food preferences.",
          role: "iOS Mobile Application Developer",
          timeline: "Oct 2025 to Nov 2025",
          tools: "Swift, XCode, GitHub, iOS, TheMealDB API",
          type: "iOS Mobile app",
          problem:
            // "[What was not working, and for whom? Two or three sentences.]",
            "Difficulty finding recipes based on food preferences to those who are looking for food.",
          action: [
            // [
            //   "Took part in planning and developing Zest as an iOS recipe discovery application.",
            // ],
            // [
            //   "Focused on creating a simple and intuitive interface to make recipe discovery easier for users.",
            // ],
            // [
            //   "Worked on organising the application's structure and implementing its core features.",
            // ],
            [
              "Explored different ways to present food categories and recipe information to improve the user experience.",
            ],
            // [
            //   "Made development decisions focused on usability, maintainability and a smooth navigation experience.",
            // ],
            // [
            //   "Tested the application's functionality and refined the implementation throughout development.",
            // ],
          ],
          result: " An iOS app for discovering recipes and exploring food categories.",
          learned:
            "Spend more time planning the application architecture and defining requirements before development.",
          // "Explore integrating a recipe API to provide a larger and more diverse collection of recipes."
          //   "Conduct usability testing earlier to identify areas where the user experience could be improved.",
          // "Implement more comprehensive testing to identify and resolve issues earlier."
          //   "Improve code organisation and reusability to make future maintenance and feature expansion easier.",
        },
      ],
    },
  },
};
