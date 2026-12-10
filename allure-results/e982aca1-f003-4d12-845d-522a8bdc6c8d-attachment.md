# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: concepts.spec.js >> Handling frames
- Location: tests\concepts.spec.js:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.waitFor: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#courses-iframe').contentFrame().getByRole('link', { name: 'Blog' }) to be visible

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - link:
      - /url: https://www.rahulshettyacademy.com/
      - img [ref=e3] [cursor=pointer]
    - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e4] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/hyd-qa-summit
    - generic [ref=e5]:
      - link [ref=e6] [cursor=pointer]:
        - /url: https://www.rahulshettyacademy.com/
        - button "Home" [ref=e7]
      - button "Practice" [ref=e8] [cursor=pointer]
      - button "Login" [ref=e9] [cursor=pointer]
      - button "Signup" [ref=e10] [cursor=pointer]
  - heading "Practice Page" [level=1] [ref=e11]
  - generic [ref=e12]:
    - group "Radio Button Example" [ref=e14]:
      - generic [ref=e16] [cursor=pointer]:
        - radio [ref=e17]
        - text: Radio1
      - generic [ref=e18] [cursor=pointer]:
        - radio [ref=e19]
        - text: Radio2
      - generic [ref=e20] [cursor=pointer]:
        - radio [ref=e21]
        - text: Radio3
    - group "Suggession Class Example" [ref=e23]:
      - textbox "Type to Select Countries" [ref=e25]
    - group "Dropdown Example" [ref=e27]:
      - combobox [ref=e29]:
        - option "Select" [selected]
        - option "Option1"
        - option "Option2"
        - option "Option3"
    - group "Checkbox Example" [ref=e31]:
      - generic [ref=e33] [cursor=pointer]:
        - checkbox [ref=e34]
        - text: Option1
      - generic [ref=e35] [cursor=pointer]:
        - checkbox [ref=e36]
        - text: Option2
      - generic [ref=e37] [cursor=pointer]:
        - checkbox [ref=e38]
        - text: Option3
  - generic [ref=e39]:
    - group "Switch Window Example" [ref=e41]:
      - button "Open Window" [ref=e43] [cursor=pointer]
    - group "Switch Tab Example" [ref=e45]:
      - link "Open Tab" [ref=e47] [cursor=pointer]:
        - /url: https://www.qaclickacademy.com
    - group "Switch To Alert Example" [ref=e49]:
      - textbox "Enter Your Name" [ref=e51]
      - button "Alert" [ref=e52] [cursor=pointer]
      - button "Confirm" [ref=e53] [cursor=pointer]
  - generic [ref=e54]:
    - group "Web Table Example" [ref=e56]:
      - table [ref=e58]:
        - rowgroup [ref=e59]:
          - row [ref=e60]:
            - columnheader "Instructor" [ref=e61]
            - columnheader "Course" [ref=e62]
            - columnheader "Price" [ref=e63]
          - row [ref=e64]:
            - cell "Rahul Shetty" [ref=e65]
            - cell "Selenium Webdriver with Java Basics + Advanced + Interview Guide" [ref=e66]
            - cell "30" [ref=e67]
          - row [ref=e68]:
            - cell "Rahul Shetty" [ref=e69]
            - cell "Learn SQL in Practical + Database Testing from Scratch" [ref=e70]
            - cell "25" [ref=e71]
          - row [ref=e72]:
            - cell "Rahul Shetty" [ref=e73]
            - cell "Appium (Selenium) - Mobile Automation Testing from Scratch" [ref=e74]
            - cell "30" [ref=e75]
          - row [ref=e76]:
            - cell "Rahul Shetty" [ref=e77]
            - cell "WebSecurity Testing for Beginners-QA knowledge to next level" [ref=e78]
            - cell "20" [ref=e79]
          - row [ref=e80]:
            - cell "Rahul Shetty" [ref=e81]
            - cell "Learn JMETER from Scratch - (Performance + Load) Testing Tool" [ref=e82]
            - cell "25" [ref=e83]
          - row [ref=e84]:
            - cell "Rahul Shetty" [ref=e85]
            - cell "WebServices / REST API Testing with SoapUI" [ref=e86]
            - cell "35" [ref=e87]
          - row [ref=e88]:
            - cell "Rahul Shetty" [ref=e89]
            - cell "QA Expert Course :Software Testing + Bugzilla + SQL + Agile" [ref=e90]
            - cell "25" [ref=e91]
          - row [ref=e92]:
            - cell "Rahul Shetty" [ref=e93]
            - cell "Master Selenium Automation in simple Python Language" [ref=e94]
            - cell "25" [ref=e95]
          - row [ref=e96]:
            - cell "Rahul Shetty" [ref=e97]
            - cell "Advanced Selenium Framework Pageobject, TestNG, Maven, Jenkins,C" [ref=e98]
            - cell "20" [ref=e99]
          - row [ref=e100]:
            - cell "Rahul Shetty" [ref=e101]
            - cell "Write effective QA Resume that will turn to interview call" [ref=e102]
            - cell "0" [ref=e103]
    - generic [ref=e104]:
      - group "Element Displayed Example" [ref=e105]:
        - button "Hide" [ref=e107] [cursor=pointer]
        - button "Show" [ref=e108] [cursor=pointer]
        - textbox "Hide/Show Example" [ref=e109]
      - group "Web Table Fixed header" [ref=e110]:
        - table [ref=e113]:
          - rowgroup [ref=e114]:
            - row [ref=e115]:
              - columnheader "Name" [ref=e116]
              - columnheader "Position" [ref=e117]
              - columnheader "City" [ref=e118]
              - columnheader "Amount" [ref=e119]
          - rowgroup [ref=e120]:
            - row [ref=e121]:
              - cell "Alex" [ref=e122]
              - cell "Engineer" [ref=e123]
              - cell "Chennai" [ref=e124]
              - cell "28" [ref=e125]
            - row [ref=e126]:
              - cell "Ben" [ref=e127]
              - cell "Mechanic" [ref=e128]
              - cell "Bengaluru" [ref=e129]
              - cell "23" [ref=e130]
            - row [ref=e131]:
              - cell "Dwayne" [ref=e132]
              - cell "Manager" [ref=e133]
              - cell "Kolkata" [ref=e134]
              - cell "48" [ref=e135]
            - row [ref=e136]:
              - cell "Ivory" [ref=e137]
              - cell "Receptionist" [ref=e138]
              - cell "Chennai" [ref=e139]
              - cell "18" [ref=e140]
            - row [ref=e141]:
              - cell "Jack" [ref=e142]
              - cell "Engineer" [ref=e143]
              - cell "Pune" [ref=e144]
              - cell "32" [ref=e145]
            - row [ref=e146]:
              - cell "Joe" [ref=e147]
              - cell "Postman" [ref=e148]
              - cell "Chennai" [ref=e149]
              - cell "46" [ref=e150]
            - row [ref=e151]:
              - cell "Raymond" [ref=e152]
              - cell "Businessman" [ref=e153]
              - cell "Mumbai" [ref=e154]
              - cell "37" [ref=e155]
            - row [ref=e156]:
              - cell "Ronaldo" [ref=e157]
              - cell "Sportsman" [ref=e158]
              - cell "Chennai" [ref=e159]
              - cell "31" [ref=e160]
            - row [ref=e161]:
              - cell "Smith" [ref=e162]
              - cell "Cricketer" [ref=e163]
              - cell "Delhi" [ref=e164]
              - cell "33" [ref=e165]
        - generic [ref=e166]: "Total Amount Collected: 296"
  - group "Mouse Hover Example" [ref=e169]:
    - button "Mouse Hover" [ref=e172] [cursor=pointer]
  - group "iFrame Example" [ref=e174]:
    - iframe [active] [ref=e176]:
      - generic [ref=f1e1]:
        - generic [ref=f1e2]:
          - button "Skip to main content" [ref=f1e3] [cursor=pointer]
          - navigation [ref=f1e7]:
            - generic [ref=f1e8]:
              - link [ref=f1e9] [cursor=pointer]:
                - /url: https://courses.rahulshettyacademy.com
                - img "Rahul Shetty Academy logo" [ref=f1e10]
              - navigation "Main" [ref=f1e12]:
                - list [ref=f1e14]:
                  - listitem [ref=f1e15]:
                    - link "Browse products" [ref=f1e16] [cursor=pointer]:
                      - /url: /l/products
                  - listitem [ref=f1e17]:
                    - button "More" [expanded] [active] [ref=f1e18]
                    - generic "More" [ref=f1e22]:
                      - list [ref=f1e23]:
                        - listitem [ref=f1e24]:
                          - link "All Access" [ref=f1e25] [cursor=pointer]:
                            - /url: https://rahulshettyacademy.com/all-access-subscription
                        - listitem [ref=f1e26]:
                          - link "Career Accelarator" [ref=f1e27] [cursor=pointer]:
                            - /url: https://rahulshettyacademy.com/qa-career-accelerator-job-ready
                        - listitem [ref=f1e28]:
                          - link "Practice Apps" [ref=f1e29] [cursor=pointer]:
                            - /url: https://rahulshettyacademy.com/practice
                  - listitem [ref=f1e30]:
                    - link "Sign up" [ref=f1e31] [cursor=pointer]:
                      - /url: https://courses.rahulshettyacademy.com/sign_up
                  - listitem [ref=f1e32]:
                    - link "Log in" [ref=f1e33] [cursor=pointer]:
                      - /url: https://courses.rahulshettyacademy.com/sign_in
          - main [ref=f1e36]:
            - heading "Browse products" [level=1] [ref=f1e37]
            - generic [ref=f1e38]:
              - heading "Browse products" [level=2] [ref=f1e39]
              - group "Product filters:" [ref=f1e41]:
                - generic [ref=f1e43]:
                  - generic [ref=f1e44]:
                    - generic [ref=f1e45]: search
                    - searchbox "Search product names" [ref=f1e47]
                  - combobox "Filter by author" [ref=f1e48] [cursor=pointer]:
                    - generic: All authors
                  - combobox "Filter by product type" [ref=f1e51] [cursor=pointer]:
                    - generic: All product types
                - generic [ref=f1e55]:
                  - generic [ref=f1e56]: "Sort by:"
                  - combobox "Product sort options" [ref=f1e57] [cursor=pointer]:
                    - generic [ref=f1e58]: import_export
                    - generic: Recommended order
              - generic [ref=f1e63]:
                - generic [ref=f1e64]:
                  - link "Product image for All-Access Membership All-Access Membership Boost your career with UNLIMITED ACCESS to ALL existing and future courses. Course bundleBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e66] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/l/pdp/all-access-membership
                    - img "Product image for All-Access Membership" [ref=f1e68]
                    - generic [ref=f1e69]:
                      - generic [ref=f1e70]:
                        - heading "All-Access Membership" [level=2] [ref=f1e71]
                        - paragraph [ref=f1e72]: Boost your career with UNLIMITED ACCESS to ALL existing and future courses.
                        - paragraph [ref=f1e73]: Course bundle•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e74]: Learn more
                  - 'link "Product image for Security Testing Essentials for QA Engineers Security Testing Essentials for QA Engineers FREE Course - Learn security testing the way a QA engineer actually works — by breaking a real, deliberately vulnerable shop app (RSA SecureShop) and then comparing it against its secured version. Through hands-on labs you''ll exploit and verify the core OWASP Top 10 risks — broken access control, injection, XSS, insecure design, crypto failures, misconfiguration, and vulnerable components — at the API layer, not just the UI. No prior security background needed: by the end you''ll know how to think like an attacker, test like an architect, and catch the flaws that functional testing always misses. CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e78] [cursor=pointer]':
                    - /url: https://courses.rahulshettyacademy.com/l/pdp/security-testing-essentials-for-qa-engineers
                    - img "Product image for Security Testing Essentials for QA Engineers" [ref=f1e80]
                    - generic [ref=f1e81]:
                      - generic [ref=f1e82]:
                        - heading "Security Testing Essentials for QA Engineers" [level=2] [ref=f1e83]
                        - paragraph [ref=f1e84]: "FREE Course - Learn security testing the way a QA engineer actually works — by breaking a real, deliberately vulnerable shop app (RSA SecureShop) and then comparing it against its secured version. Through hands-on labs you'll exploit and verify the core OWASP Top 10 risks — broken access control, injection, XSS, insecure design, crypto failures, misconfiguration, and vulnerable components — at the API layer, not just the UI. No prior security background needed: by the end you'll know how to think like an attacker, test like an architect, and catch the flaws that functional testing always misses."
                        - paragraph [ref=f1e85]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e86]: Learn more
                  - link "Product image for Playwright JS/TS Automation Testing from Scratch Playwright JS/TS Automation Testing from Scratch End to End Playwright tutorials on JavaScript & TypeScript -UI Testing, API testing, AI Agents, MCP, Cucumber, CI/CD etc CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e90] [cursor=pointer]:
                    - /url: /p/playwright-jsts-curriculum
                    - img "Product image for Playwright JS/TS Automation Testing from Scratch" [ref=f1e92]
                    - generic [ref=f1e93]:
                      - generic [ref=f1e94]:
                        - heading "Playwright JS/TS Automation Testing from Scratch" [level=2] [ref=f1e95]
                        - paragraph [ref=f1e96]: End to End Playwright tutorials on JavaScript & TypeScript -UI Testing, API testing, AI Agents, MCP, Cucumber, CI/CD etc
                        - paragraph [ref=f1e97]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e98]: Learn more
                  - 'link "Product image for Learn AI Tools & Build AI Agents for Software Testing Learn AI Tools & Build AI Agents for Software Testing Masterclass: Boost QA Automation Productivity with Agentic AI — Claude Code, Copilot, MCP, n8n, Subagents & Playwright CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e102] [cursor=pointer]':
                    - /url: /p/genai-ai-agents-testing-curriculum
                    - img "Product image for Learn AI Tools & Build AI Agents for Software Testing" [ref=f1e104]
                    - generic [ref=f1e105]:
                      - generic [ref=f1e106]:
                        - heading "Learn AI Tools & Build AI Agents for Software Testing" [level=2] [ref=f1e107]
                        - paragraph [ref=f1e108]: "Masterclass: Boost QA Automation Productivity with Agentic AI — Claude Code, Copilot, MCP, n8n, Subagents & Playwright"
                        - paragraph [ref=f1e109]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e110]: Learn more
                  - link "Product image for System Design & Test Architect Essentials for QA Engineers System Design & Test Architect Essentials for QA Engineers Explore How Modern Real-World Applications Work Behind the Scenes, Design Smarter Tests & Think Like a Test Architect CourseBy Rahul Shetty Learn more" [ref=f1e114] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/l/pdp/system-design-test-architect-essentials-for-qa-engineers
                    - img "Product image for System Design & Test Architect Essentials for QA Engineers" [ref=f1e116]
                    - generic [ref=f1e117]:
                      - generic [ref=f1e118]:
                        - heading "System Design & Test Architect Essentials for QA Engineers" [level=2] [ref=f1e119]
                        - paragraph [ref=f1e120]: Explore How Modern Real-World Applications Work Behind the Scenes, Design Smarter Tests & Think Like a Test Architect
                        - paragraph [ref=f1e121]: Course•By Rahul Shetty
                      - generic [ref=f1e122]: Learn more
                  - link "Product image for Selenium Webdriver with Java (Basics+Advanced+Interview Guide) Selenium Webdriver with Java (Basics+Advanced+Interview Guide) Join with us! - \"Top Ranked Selenium Course in Internet with 500k + students learning together with great collaboration CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e126] [cursor=pointer]:
                    - /url: /p/selenium-webdriver-java-curriculum
                    - img "Product image for Selenium Webdriver with Java (Basics+Advanced+Interview Guide)" [ref=f1e128]
                    - generic [ref=f1e129]:
                      - generic [ref=f1e130]:
                        - heading "Selenium Webdriver with Java (Basics+Advanced+Interview Guide)" [level=2] [ref=f1e131]
                        - paragraph [ref=f1e132]: Join with us! - "Top Ranked Selenium Course in Internet with 500k + students learning together with great collaboration
                        - paragraph [ref=f1e133]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e134]: Learn more
                  - link [ref=f1e138] [cursor=pointer]:
                    - /url: /p/ai-testing-curriculum
                    - 'img "Product image for Testing AI Systems with DeepEval: AI Agents, Chatbots & RAG" [ref=f1e140]'
                    - generic [ref=f1e141]:
                      - generic [ref=f1e142]:
                        - 'heading "Testing AI Systems with DeepEval: AI Agents, Chatbots & RAG" [level=2] [ref=f1e143]'
                        - paragraph [ref=f1e144]: Artificial Intelligence is transforming modern software, making AI testing a critical skill for QA and engineering teams. This course teaches you how to test and evaluate AI Agents, Chatbots, Copilots, and RAG applications using DeepEval, a leading open-source AI evaluation framework. You will learn to measure response quality, create Golden Datasets, evaluate AI agents and chatbots, test RAG systems, generate synthetic test data, automate evaluation workflows, and perform AI safety testing. Through hands-on exercises, you'll gain practical experience with industry-standard evaluation techniques and custom metrics. By the end of the course, you will be able to design and implement comprehensive AI testing frameworks for AI-powered applications. This course is ideal for QA Engineers, SDETs, Automation Testers, AI Engineers, Developers, and anyone looking to build in-demand AI testing skills.
                        - paragraph [ref=f1e145]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e146]: Learn more
                  - link [ref=f1e150] [cursor=pointer]:
                    - /url: /p/agentic-ai-qa-curriculum
                    - img "Product image for Learn Agentic AI – Build Multi-Agent Automation Workflows" [ref=f1e152]
                    - generic [ref=f1e153]:
                      - generic [ref=f1e154]:
                        - heading "Learn Agentic AI – Build Multi-Agent Automation Workflows" [level=2] [ref=f1e155]
                        - paragraph [ref=f1e156]: Build Autonomous AI Agents with AutoGen & MCP –End-to-End Agentic AI Workflows with 6 Agents for Real-World Automation. Welcome to the future of AI automation – Agentic AI with the AutoGen Framework. This course is your ultimate guide to building intelligent, autonomous AI agents that collaborate, self-correct, and execute complex tasks without constant human intervention. Even if you're new to this space, we start from the absolute basics—no prior knowledge of agent frameworks is required. You’ll start by mastering the core foundations – Large Language Models (LLMs), AI Agents, Multi-Agents, and the Model Context Protocol (MCP), which serves as the backbone for agent-to-tool communication. Next, you’ll learn how to engineer contexts and craft prompts that unlock the true potential of your AI agents. Through hands-on projects, you’ll build real-world agents like Browser Automation Agents, Database Agents, API Agents, and Jira Agents.
                        - paragraph [ref=f1e157]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e158]: Learn more
                  - link "Product image for Learn Postman for API Automation Testing with Javascript Learn Postman for API Automation Testing with Javascript Quick and easy way of Building WebServices & API Automated Tests with Postman including Jenkins Newman Integration CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e162] [cursor=pointer]:
                    - /url: /p/postman-api-testing-curriculum
                    - img "Product image for Learn Postman for API Automation Testing with Javascript" [ref=f1e164]
                    - generic [ref=f1e165]:
                      - generic [ref=f1e166]:
                        - heading "Learn Postman for API Automation Testing with Javascript" [level=2] [ref=f1e167]
                        - paragraph [ref=f1e168]: Quick and easy way of Building WebServices & API Automated Tests with Postman including Jenkins Newman Integration
                        - paragraph [ref=f1e169]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e170]: Learn more
                  - link [ref=f1e174] [cursor=pointer]:
                    - /url: /p/playwright-python-curriculum
                    - img "Product image for Playwright Python Automation Testing - From Zero to Expert" [ref=f1e176]
                    - generic [ref=f1e177]:
                      - generic [ref=f1e178]:
                        - heading "Playwright Python Automation Testing - From Zero to Expert" [level=2] [ref=f1e179]
                        - paragraph [ref=f1e180]: Welcome to the comprehensive Playwright Python course that covers everything from the basics to frameworks, including Python & Pytest fundamentals without need of any prior Python experience. This course is entirely practical. We will use a fully functional e-commerce application for testing and learn how to automate every scenario of the application, including dynamic components often used in modern React and Angular applications. We will also explore how to perform API testing to create data within the application using Playwright. The course will show you how to conduct end-to-end functional testing, which includes both UI testing and API testing in a single script. This script creates data, tests scenarios, and deletes the data. Advanced topics are discussed, such as grabbing session cookies using APIs and responses to bypass the UI login screen for faster and more reliable execution.
                        - paragraph [ref=f1e181]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e182]: Learn more
                  - link [ref=f1e186] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/l/pdp/2026-istqb-ai-testing-ct-ai-certification-crash-course1
                    - img "Product image for ISTQB Certified Tester–Generative AI (CT-GenAI) Crash Course" [ref=f1e188]
                    - generic [ref=f1e189]:
                      - generic [ref=f1e190]:
                        - heading "ISTQB Certified Tester–Generative AI (CT-GenAI) Crash Course" [level=2] [ref=f1e191]
                        - paragraph [ref=f1e192]: Generative AI is transforming software development, testing, and validation, making GenAI skills increasingly valuable for QA professionals. This course provides complete preparation for the ISTQB Certified Tester – Generative AI (CT-GenAI) certification, taking you from foundational concepts to exam-ready confidence. Follow the official ISTQB syllabus chapter by chapter, covering Generative AI, LLMs, prompt engineering, risks and biases, RAG, AI agents, fine-tuning, LLMOps, and the impact of GenAI on QA roles and workflows. Learn through practical testing examples, clear explanations, key terminology, and exam-focused insights. The course is also cross-referenced with practice questions to highlight commonly confused concepts and exam traps. Whether you're a manual tester, automation engineer, or QA lead, this course helps you prepare for the certification while building practical GenAI knowledge you can apply in real-world testing.
                        - paragraph [ref=f1e193]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e194]: Learn more
                  - link [ref=f1e198] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/l/pdp/k6-performance-testing-masterclass-with-javascript
                    - img "Product image for K6 – Performance Testing Masterclass with JavaScript" [ref=f1e200]
                    - generic [ref=f1e201]:
                      - generic [ref=f1e202]:
                        - heading "K6 – Performance Testing Masterclass with JavaScript" [level=2] [ref=f1e203]
                        - paragraph [ref=f1e204]: "This course focuses on modern performance testing with **K6**, going beyond simple load generation to analyze, validate, and monitor system behavior effectively. You’ll learn how to: * Design realistic load tests for APIs and browsers * Use core K6 features like stages, thresholds, checks, tags, and custom metrics * Build real-world API flows (login, registration, transactions) with dynamic data handling * Write modular, scalable scripts using JavaScript best practices * Perform browser-level testing using K6 Browser + Playwright * Capture Web Vitals like LCP and CLS to validate user experience * Integrate with Grafana Cloud for real-time dashboards and monitoring * Add performance tests into CI/CD pipelines By the end, you’ll be able to build complete, production-ready performance testing frameworks with API testing, browser validation, and observability integrated together."
                        - paragraph [ref=f1e205]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e206]: Learn more
                  - link "Product image for 2027 - SDET/QA Automation Interview Kit 2027 - SDET/QA Automation Interview Kit QA Interview Questions – Complete Preparation Library Prepare for your next QA interview with an extensive library of commonly asked interview questions, covering traditional software testing, automation, programming, and modern AI testing. Whether you're preparing for a Manual QA, Automation Tester, SDET, or Test Architect role, this course helps you revise key concepts, strengthen your technical knowledge, and prepare confidently. One course. Hundreds of interview questions. Everything in one place CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e210] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/l/pdp/sdet-qa-automation-interview-kit-java-logic-program
                    - img "Product image for 2027 - SDET/QA Automation Interview Kit" [ref=f1e212]
                    - generic [ref=f1e213]:
                      - generic [ref=f1e214]:
                        - heading "2027 - SDET/QA Automation Interview Kit" [level=2] [ref=f1e215]
                        - paragraph [ref=f1e216]: QA Interview Questions – Complete Preparation Library Prepare for your next QA interview with an extensive library of commonly asked interview questions, covering traditional software testing, automation, programming, and modern AI testing. Whether you're preparing for a Manual QA, Automation Tester, SDET, or Test Architect role, this course helps you revise key concepts, strengthen your technical knowledge, and prepare confidently. One course. Hundreds of interview questions. Everything in one place
                        - paragraph [ref=f1e217]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e218]: Learn more
                  - link "Product image for Learn Data Structures & Algorithms - Crack Coding Interviews Learn Data Structures & Algorithms - Crack Coding Interviews CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e222] [cursor=pointer]:
                    - /url: /p/data-structures-algorithms
                    - img "Product image for Learn Data Structures & Algorithms - Crack Coding Interviews" [ref=f1e224]
                    - generic [ref=f1e225]:
                      - generic [ref=f1e226]:
                        - heading "Learn Data Structures & Algorithms - Crack Coding Interviews" [level=2] [ref=f1e227]
                        - paragraph [ref=f1e228]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e229]: Learn more
                  - link [ref=f1e233] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/l/pdp/2025-istqb-certified-tester-foundation-level-crash-course
                    - img "Product image for 2026 -ISTQB Certified Tester Foundation level -Crash Course" [ref=f1e235]
                    - generic [ref=f1e236]:
                      - generic [ref=f1e237]:
                        - heading "2026 -ISTQB Certified Tester Foundation level -Crash Course" [level=2] [ref=f1e238]
                        - paragraph [ref=f1e239]: ISTQB Certified Tester – Foundation Level (CTFL)The worldwide recognized certification for QA professionals that can significantly boost your credentials. Welcome to this comprehensive course! All you need to do is sit back, relax, and follow along as I guide you through every topic in the official ISTQB exam syllabus, explained with real-time examples to prepare you thoroughly for the exam. Whether you are new to software testing or looking to strengthen your fundamentals, this course is structured to help you gain confidence and clarity. Course FAQs ISTQB Syllabus-Oriented Course content prepared entirely based on the official ISTQB syllabus. Practical Approach Concepts explained with real-world examples so you can easily relate them to your work. Comprehensive Learning Structure Each concept is followed by supplementary reading materials. Chapter-by-chapter exam simulation quizzes to build confidence. Full-length quiz tests at the end to ensure complete preparation.
                        - paragraph [ref=f1e240]: Course•By Rahul Shetty
                      - generic [ref=f1e241]: Learn more
                  - link "Product image for Master Software Testing+Jira+Agile on Live App-Be a TeamLead Master Software Testing+Jira+Agile on Live App-Be a TeamLead 2020 BEST job oriented Software Manual Testing course on real time Project+Interview ques+Resume Prep+ Lifetime Support CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e245] [cursor=pointer]:
                    - /url: /p/manual-testing-tutorial
                    - img "Product image for Master Software Testing+Jira+Agile on Live App-Be a TeamLead" [ref=f1e247]
                    - generic [ref=f1e248]:
                      - generic [ref=f1e249]:
                        - heading "Master Software Testing+Jira+Agile on Live App-Be a TeamLead" [level=2] [ref=f1e250]
                        - paragraph [ref=f1e251]: 2020 BEST job oriented Software Manual Testing course on real time Project+Interview ques+Resume Prep+ Lifetime Support
                        - paragraph [ref=f1e252]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e253]: Learn more
                  - link "Product image for MentorShip @Rahul Shetty MentorShip @Rahul Shetty Proper Guidance at right time of your Career can bring the Biggest Change in your Life CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e257] [cursor=pointer]:
                    - /url: /p/mentorship-rahul-shetty
                    - img "Product image for MentorShip @Rahul Shetty" [ref=f1e259]
                    - generic [ref=f1e260]:
                      - generic [ref=f1e261]:
                        - heading "MentorShip @Rahul Shetty" [level=2] [ref=f1e262]
                        - paragraph [ref=f1e263]: Proper Guidance at right time of your Career can bring the Biggest Change in your Life
                        - paragraph [ref=f1e264]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e265]: Learn more
                  - 'link "Product image for REST API Testing(Automation) from scratch-Rest Assured java REST API Testing(Automation) from scratch-Rest Assured java Join the-\"Top Ranked #1 Master API Automation course - 10000+ students learning together with great collaboration. CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e269] [cursor=pointer]':
                    - /url: /p/rest-asured-api-curriculum
                    - img "Product image for REST API Testing(Automation) from scratch-Rest Assured java" [ref=f1e271]
                    - generic [ref=f1e272]:
                      - generic [ref=f1e273]:
                        - heading "REST API Testing(Automation) from scratch-Rest Assured java" [level=2] [ref=f1e274]
                        - paragraph [ref=f1e275]: "Join the-\"Top Ranked #1 Master API Automation course - 10000+ students learning together with great collaboration."
                        - paragraph [ref=f1e276]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e277]: Learn more
                  - link "Product image for Appium (Selenium)-Mobile Automation Testing from Scratch Appium (Selenium)-Mobile Automation Testing from Scratch Learn Everything You Need to Know About Mobile Automation (Android+ IOS) Even If You've Never Programmed Before! CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e281] [cursor=pointer]:
                    - /url: /p/appium-tutorial
                    - img "Product image for Appium (Selenium)-Mobile Automation Testing from Scratch" [ref=f1e283]
                    - generic [ref=f1e284]:
                      - generic [ref=f1e285]:
                        - heading "Appium (Selenium)-Mobile Automation Testing from Scratch" [level=2] [ref=f1e286]
                        - paragraph [ref=f1e287]: Learn Everything You Need to Know About Mobile Automation (Android+ IOS) Even If You've Never Programmed Before!
                        - paragraph [ref=f1e288]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e289]: Learn more
                  - link "Product image for Azure Devops Fundamentals for Testers -CI/CD+Project Boards Azure Devops Fundamentals for Testers -CI/CD+Project Boards Step by step Tutorial to understand CI/CD pipelines ,Release activities, Docker, Code Repos, Project Boards, in Azure CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e293] [cursor=pointer]:
                    - /url: /p/azure-devops-fundamentals-for-testers-ci-cd-project-boards
                    - img "Product image for Azure Devops Fundamentals for Testers -CI/CD+Project Boards" [ref=f1e295]
                    - generic [ref=f1e296]:
                      - generic [ref=f1e297]:
                        - heading "Azure Devops Fundamentals for Testers -CI/CD+Project Boards" [level=2] [ref=f1e298]
                        - paragraph [ref=f1e299]: Step by step Tutorial to understand CI/CD pipelines ,Release activities, Docker, Code Repos, Project Boards, in Azure
                        - paragraph [ref=f1e300]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e301]: Learn more
                  - link [ref=f1e305] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/l/pdp/playwright-java-automation-testing-from-basics-to-framework
                    - img "Product image for Playwright JAVA Automation Testing -From Basics to Framework" [ref=f1e307]
                    - generic [ref=f1e308]:
                      - generic [ref=f1e309]:
                        - heading "Playwright JAVA Automation Testing -From Basics to Framework" [level=2] [ref=f1e310]
                        - paragraph [ref=f1e311]: Playwright has rapidly become one of the most in-demand automation frameworks, offering fast, reliable, and cross-browser testing with a single API. Built by Microsoft, it supports Chromium, Firefox, and WebKit while providing powerful features like auto-waiting, network interception, API testing, parallel execution, tracing, mobile emulation, and advanced debugging. This course takes you from Playwright fundamentals to building a production-ready automation framework using Java. You'll learn UI and API automation, Page Object Model, data-driven testing, reusable utilities, browser factory, parallel execution, Maven profiles, Allure reporting, GitHub Actions CI/CD, Trace Viewer, and AI-powered automation with Playwright AI Agents & MCP. Whether you're a manual tester, Selenium engineer, or QA professional, this course equips you with the practical skills to build scalable, enterprise-ready automation frameworks and confidently advance your automation career.
                        - paragraph [ref=f1e312]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e313]: Learn more
                  - link [ref=f1e317] [cursor=pointer]:
                    - /url: /p/introduction-to-machine-learning-models-ai-testing
                    - img "Product image for Introduction to Machine Learning Models (AI) Testing" [ref=f1e319]
                    - generic [ref=f1e320]:
                      - generic [ref=f1e321]:
                        - heading "Introduction to Machine Learning Models (AI) Testing" [level=2] [ref=f1e322]
                        - paragraph [ref=f1e323]: This course will introduce you to the World of Machine Learning Models Testing. As AI continues to revolutionize industries, many companies are developing their own ML models to enhance their business operations. However, testing these models presents unique challenges that differ from traditional software testing. Machine Learning Model testing requires a deeper understanding of both data quality and model behavior, as well as the algorithms that power them. This Course starts with explaining the fundamentals of the Artificial Intelligence & Machine Learning concepts and gets deep dive into testing concepts & Strategies for Machine Learning models with real time examples. Please Note:This course highlights specialized testing types and methodologies unique to Machine Learning Testing, with real-world examples. No specific programming language or code is involved in this tutorial.
                        - paragraph [ref=f1e324]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e325]: Learn more
                  - link "Product image for LangChain Framework for Beginners – Build AI Agents + RAG LangChain Framework for Beginners – Build AI Agents + RAG Learn LangChain 1.0 with AI Agents, Tools, RAG Pipelines, Agentic RAG, Middleware, MCP Integration& LangGraph Deployment CourseBy Rahul Shetty Learn more" [ref=f1e329] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/l/pdp/langchain-framework-for-beginners-build-ai-agents-rag
                    - img "Product image for LangChain Framework for Beginners – Build AI Agents + RAG" [ref=f1e331]
                    - generic [ref=f1e332]:
                      - generic [ref=f1e333]:
                        - heading "LangChain Framework for Beginners – Build AI Agents + RAG" [level=2] [ref=f1e334]
                        - paragraph [ref=f1e335]: Learn LangChain 1.0 with AI Agents, Tools, RAG Pipelines, Agentic RAG, Middleware, MCP Integration& LangGraph Deployment
                        - paragraph [ref=f1e336]: Course•By Rahul Shetty
                      - generic [ref=f1e337]: Learn more
                  - link "Product image for Learn ETL Testing & Data Warehouse fundamentals Learn ETL Testing & Data Warehouse fundamentals Be a Data Quality Assurance Engineer — Build a strong foundation in ETL, Data Warehousing, and testing for data quality. What you will Learn? 1. Understand ETL & Data Warehouse fundamentals with real-world business case examples. 2. Build a complete ETL pipeline using Pentaho Data Integration from scratch. 3. Design effective ETL test scenarios using SQL queries for data quality validation. 4. Understand the scope of ETL testing at each layer of the pipeline with practical examples 5. Learn Slowly Changing Dimensions and how to test them in ETL workflows. 6. Explore ETL vs ELT architectures and when to use each in modern data stacks. 7. Discover why data quality testing is critical before using data to train LLMs and AI models. CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e341] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/l/pdp/learn-etl-testing-data-warehouse-fundamentals
                    - img "Product image for Learn ETL Testing & Data Warehouse fundamentals" [ref=f1e343]
                    - generic [ref=f1e344]:
                      - generic [ref=f1e345]:
                        - heading "Learn ETL Testing & Data Warehouse fundamentals" [level=2] [ref=f1e346]
                        - paragraph [ref=f1e347]: Be a Data Quality Assurance Engineer — Build a strong foundation in ETL, Data Warehousing, and testing for data quality. What you will Learn? 1. Understand ETL & Data Warehouse fundamentals with real-world business case examples. 2. Build a complete ETL pipeline using Pentaho Data Integration from scratch. 3. Design effective ETL test scenarios using SQL queries for data quality validation. 4. Understand the scope of ETL testing at each layer of the pipeline with practical examples 5. Learn Slowly Changing Dimensions and how to test them in ETL workflows. 6. Explore ETL vs ELT architectures and when to use each in modern data stacks. 7. Discover why data quality testing is critical before using data to train LLMs and AI models.
                        - paragraph [ref=f1e348]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e349]: Learn more
                  - link [ref=f1e353] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/l/pdp/2026-istqb-ai-testing-ct-ai-certification-crash-course
                    - img "Product image for 2026 - ISTQB AI Testing (CT-AI) Certification - Crash Course" [ref=f1e355]
                    - generic [ref=f1e356]:
                      - generic [ref=f1e357]:
                        - heading "2026 - ISTQB AI Testing (CT-AI) Certification - Crash Course" [level=2] [ref=f1e358]
                        - paragraph [ref=f1e359]: A complete practical course to make you understand AI Testing with ISTQB exam readiness.Traditional software testing assumes predictable logic and fixed expected outputs. AI systems don’t work that way. They learn from data, evolve over time, behave probabilistically, and often operate as black boxes. This shift breaks many traditional testing assumptions. In this course, you will learn how to test AI-based systems the right way, using globally accepted ISTQB AI Testing (CT-AI) principles, explained clearly and practically for testers. This course starts by building strong foundations. You will first understand what AI really is, how AI-based systems differ from conventional software, and why new testing strategies are required. You’ll then learn machine learning fundamentals — supervised, unsupervised, and reinforcement learning — not as a data scientist, but from a tester’s mindset.
                        - paragraph [ref=f1e360]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e361]: Learn more
                  - link [ref=f1e365] [cursor=pointer]:
                    - /url: /p/build-your-own-mcp-servers-with-typescript-beginners-guide
                    - img "Product image for Build Your Own MCP Servers with TypeScript -Beginner’s Guide" [ref=f1e367]
                    - generic [ref=f1e368]:
                      - generic [ref=f1e369]:
                        - heading "Build Your Own MCP Servers with TypeScript -Beginner’s Guide" [level=2] [ref=f1e370]
                        - paragraph [ref=f1e371]: "The Model Context Protocol (MCP) is redefining how Large Language Models interact with real-world systems — allowing AI to go beyond conversations and perform actual tasks.This course, “Build Your Own MCP Server with TypeScript,” is a complete hands-on guide that takes you from the fundamentals of MCP to building and deploying a working server that bridges your backend code with AI models like Claude. You’ll begin by understanding the core architecture of MCP — its four pillars: Tools, Resources, Prompts, and Sampling — and how each allows an AI to securely access databases, APIs, or system functions. Then, you’ll build a complete e-commerce CRUD codebase in Node.js/TypeScript, where products can be added, updated, deleted, and fetched through natural language queries. By the end, you’ll see your LLM perform real database operations just by asking it in plain English."
                        - paragraph [ref=f1e372]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e373]: Learn more
                  - link "Product image for Test Automation Robot Framework with Python - Selenium Tests Test Automation Robot Framework with Python - Selenium Tests Build Selenium UI & API Tests in fastest & easiest way using Robot Framework from this Step by step tutorial CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e377] [cursor=pointer]:
                    - /url: /p/robot-framework-selenium
                    - img "Product image for Test Automation Robot Framework with Python - Selenium Tests" [ref=f1e379]
                    - generic [ref=f1e380]:
                      - generic [ref=f1e381]:
                        - heading "Test Automation Robot Framework with Python - Selenium Tests" [level=2] [ref=f1e382]
                        - paragraph [ref=f1e383]: Build Selenium UI & API Tests in fastest & easiest way using Robot Framework from this Step by step tutorial
                        - paragraph [ref=f1e384]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e385]: Learn more
                  - link "Product image for Angular Fundamentals from Scratch & Unit/Integration Testing Angular Fundamentals from Scratch & Unit/Integration Testing Get into Web Development with solid understanding of Angular Basics and write Tests for your code to be White Box tester CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e389] [cursor=pointer]:
                    - /url: /p/angular-fundamentals-unit-integration-testing
                    - img "Product image for Angular Fundamentals from Scratch & Unit/Integration Testing" [ref=f1e391]
                    - generic [ref=f1e392]:
                      - generic [ref=f1e393]:
                        - heading "Angular Fundamentals from Scratch & Unit/Integration Testing" [level=2] [ref=f1e394]
                        - paragraph [ref=f1e395]: Get into Web Development with solid understanding of Angular Basics and write Tests for your code to be White Box tester
                        - paragraph [ref=f1e396]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e397]: Learn more
                  - link "Product image for Core Java for Automation Testers + Interview Programs Core Java for Automation Testers + Interview Programs A step by step Practical tutorial to master in JAVA with tons of Programming examples and Interview Questions CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e401] [cursor=pointer]:
                    - /url: /p/core-java-for-automation-testers-interview-programs
                    - img "Product image for Core Java for Automation Testers + Interview Programs" [ref=f1e403]
                    - generic [ref=f1e404]:
                      - generic [ref=f1e405]:
                        - heading "Core Java for Automation Testers + Interview Programs" [level=2] [ref=f1e406]
                        - paragraph [ref=f1e407]: A step by step Practical tutorial to master in JAVA with tons of Programming examples and Interview Questions
                        - paragraph [ref=f1e408]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e409]: Learn more
                  - link "Product image for Learn Java Design Patterns for Test Framework Learn Java Design Patterns for Test Framework Build Industry Standard Automation Framework with Top Coding Design Patterns & Seamless Integration to Latest tech tools CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e413] [cursor=pointer]:
                    - /url: /p/learn-java-design-patterns-for-test-framework
                    - img "Product image for Learn Java Design Patterns for Test Framework" [ref=f1e415]
                    - generic [ref=f1e416]:
                      - generic [ref=f1e417]:
                        - heading "Learn Java Design Patterns for Test Framework" [level=2] [ref=f1e418]
                        - paragraph [ref=f1e419]: Build Industry Standard Automation Framework with Top Coding Design Patterns & Seamless Integration to Latest tech tools
                        - paragraph [ref=f1e420]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e421]: Learn more
                  - link "Product image for Spring Boot Fundamentals with Unit Testing (MockMVC/Mockito) Spring Boot Fundamentals with Unit Testing (MockMVC/Mockito) Develop backend Rest Services/API from scratch and build Unit Tests & Integration Tests using Spring Boot CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e425] [cursor=pointer]:
                    - /url: /p/spring-boot-fundamentals-with-unit-testing-mockmvc-mockito
                    - img "Product image for Spring Boot Fundamentals with Unit Testing (MockMVC/Mockito)" [ref=f1e427]
                    - generic [ref=f1e428]:
                      - generic [ref=f1e429]:
                        - heading "Spring Boot Fundamentals with Unit Testing (MockMVC/Mockito)" [level=2] [ref=f1e430]
                        - paragraph [ref=f1e431]: Develop backend Rest Services/API from scratch and build Unit Tests & Integration Tests using Spring Boot
                        - paragraph [ref=f1e432]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e433]: Learn more
                  - link "Product image for WebDriverIO + Node.js -JavaScript UI Automation from Scratch WebDriverIO + Node.js -JavaScript UI Automation from Scratch Top class tutorial on WebDriverIO ( Selenium JavaScript) Automation Testing from basics to Framework including JS Basics CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e437] [cursor=pointer]:
                    - /url: /p/webdriverio-tutorial
                    - img "Product image for WebDriverIO + Node.js -JavaScript UI Automation from Scratch" [ref=f1e439]
                    - generic [ref=f1e440]:
                      - generic [ref=f1e441]:
                        - heading "WebDriverIO + Node.js -JavaScript UI Automation from Scratch" [level=2] [ref=f1e442]
                        - paragraph [ref=f1e443]: Top class tutorial on WebDriverIO ( Selenium JavaScript) Automation Testing from basics to Framework including JS Basics
                        - paragraph [ref=f1e444]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e445]: Learn more
                  - link "Product image for Cypress-Modern Automation Testing from Scratch + Framework Cypress-Modern Automation Testing from Scratch + Framework Learn Cypress (Future of Automation) for front end Web testing +Integration testing(XHR / API) with real time examples CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e449] [cursor=pointer]:
                    - /url: /p/cypress-testing-automation-tutorial
                    - img "Product image for Cypress-Modern Automation Testing from Scratch + Framework" [ref=f1e451]
                    - generic [ref=f1e452]:
                      - generic [ref=f1e453]:
                        - heading "Cypress-Modern Automation Testing from Scratch + Framework" [level=2] [ref=f1e454]
                        - paragraph [ref=f1e455]: Learn Cypress (Future of Automation) for front end Web testing +Integration testing(XHR / API) with real time examples
                        - paragraph [ref=f1e456]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e457]: Learn more
                  - link "Product image for Python SDET-BackEnd /Rest API Automation from Scratch Python SDET-BackEnd /Rest API Automation from Scratch CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e461] [cursor=pointer]:
                    - /url: /p/python-sdet-backend-rest-api-automation-from-scratch
                    - img "Product image for Python SDET-BackEnd /Rest API Automation from Scratch" [ref=f1e463]
                    - generic [ref=f1e464]:
                      - generic [ref=f1e465]:
                        - heading "Python SDET-BackEnd /Rest API Automation from Scratch" [level=2] [ref=f1e466]
                        - paragraph [ref=f1e467]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e468]: Learn more
                  - link "Product image for Learn JMETER from Scratch -(Performance + Load) Testing Tool Learn JMETER from Scratch -(Performance + Load) Testing Tool CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e472] [cursor=pointer]:
                    - /url: /p/jmeter-tutorial
                    - img "Product image for Learn JMETER from Scratch -(Performance + Load) Testing Tool" [ref=f1e474]
                    - generic [ref=f1e475]:
                      - generic [ref=f1e476]:
                        - heading "Learn JMETER from Scratch -(Performance + Load) Testing Tool" [level=2] [ref=f1e477]
                        - paragraph [ref=f1e478]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e479]: Learn more
                  - link "Product image for Devops Fundamentals- CI/CD with AWS +Docker+Ansible+Jenkins Devops Fundamentals- CI/CD with AWS +Docker+Ansible+Jenkins Step by step Practical course to Automate Continuous Integration/Delivery process with Ansible,Jenkins,GIT,Docker on AWS CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e483] [cursor=pointer]:
                    - /url: /p/ci-cd-pipeline-jenkins
                    - img "Product image for Devops Fundamentals- CI/CD with AWS +Docker+Ansible+Jenkins" [ref=f1e485]
                    - generic [ref=f1e486]:
                      - generic [ref=f1e487]:
                        - heading "Devops Fundamentals- CI/CD with AWS +Docker+Ansible+Jenkins" [level=2] [ref=f1e488]
                        - paragraph [ref=f1e489]: Step by step Practical course to Automate Continuous Integration/Delivery process with Ansible,Jenkins,GIT,Docker on AWS
                        - paragraph [ref=f1e490]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e491]: Learn more
                  - link "Product image for Web Security/Penetration Testing for Beginners Web Security/Penetration Testing for Beginners This course will take your skill set to next level as a Penetration Tester with Web security Knowledge CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e495] [cursor=pointer]:
                    - /url: /p/websecurity-testing-for-beginners
                    - img "Product image for Web Security/Penetration Testing for Beginners" [ref=f1e497]
                    - generic [ref=f1e498]:
                      - generic [ref=f1e499]:
                        - heading "Web Security/Penetration Testing for Beginners" [level=2] [ref=f1e500]
                        - paragraph [ref=f1e501]: This course will take your skill set to next level as a Penetration Tester with Web security Knowledge
                        - paragraph [ref=f1e502]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e503]: Learn more
                  - link "Product image for Learn SQL in Practical + DataBase Testing from Scratch Learn SQL in Practical + DataBase Testing from Scratch Training in Practical approach with Real time Scenarios CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e507] [cursor=pointer]:
                    - /url: /p/learn-sql-in-practical-database-testing-from-scratch
                    - img "Product image for Learn SQL in Practical + DataBase Testing from Scratch" [ref=f1e509]
                    - generic [ref=f1e510]:
                      - generic [ref=f1e511]:
                        - heading "Learn SQL in Practical + DataBase Testing from Scratch" [level=2] [ref=f1e512]
                        - paragraph [ref=f1e513]: Training in Practical approach with Real time Scenarios
                        - paragraph [ref=f1e514]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e515]: Learn more
                  - link "Product image for WebServices/REST API Testing with SoapUI WebServices/REST API Testing with SoapUI Stand out in the Market with powerful Webservice/REST API Testing skills CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e519] [cursor=pointer]:
                    - /url: /p/soapui-testing
                    - img "Product image for WebServices/REST API Testing with SoapUI" [ref=f1e521]
                    - generic [ref=f1e522]:
                      - generic [ref=f1e523]:
                        - heading "WebServices/REST API Testing with SoapUI" [level=2] [ref=f1e524]
                        - paragraph [ref=f1e525]: Stand out in the Market with powerful Webservice/REST API Testing skills
                        - paragraph [ref=f1e526]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e527]: Learn more
                  - link "Product image for Advanced Selenium(Architect)-Pageobject,TestNG,Maven,Jenkins,Ant,Cucumber Advanced Selenium(Architect)-Pageobject,TestNG,Maven,Jenkins,Ant,Cucumber \"One Single Course to Master Test Automation Framework with all Latest Technologies available in globe! \" CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e531] [cursor=pointer]:
                    - /url: /p/selenium-framework-design-pageobjecttestngmavenjenkins
                    - img "Product image for Advanced Selenium(Architect)-Pageobject,TestNG,Maven,Jenkins,Ant,Cucumber" [ref=f1e533]
                    - generic [ref=f1e534]:
                      - generic [ref=f1e535]:
                        - heading "Advanced Selenium(Architect)-Pageobject,TestNG,Maven,Jenkins,Ant,Cucumber" [level=2] [ref=f1e536]
                        - paragraph [ref=f1e537]: "\"One Single Course to Master Test Automation Framework with all Latest Technologies available in globe! \""
                        - paragraph [ref=f1e538]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e539]: Learn more
                  - link "Product image for Selenium Python Automation Testing from Scratch + Frameworks Selenium Python Automation Testing from Scratch + Frameworks UPDATED -one Single Course to Learn Python Programming + Selenium Python Automation from Basics to Advanced level CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e543] [cursor=pointer]:
                    - /url: /p/selenium-python-tutorial
                    - img "Product image for Selenium Python Automation Testing from Scratch + Frameworks" [ref=f1e545]
                    - generic [ref=f1e546]:
                      - generic [ref=f1e547]:
                        - heading "Selenium Python Automation Testing from Scratch + Frameworks" [level=2] [ref=f1e548]
                        - paragraph [ref=f1e549]: UPDATED -one Single Course to Learn Python Programming + Selenium Python Automation from Basics to Advanced level
                        - paragraph [ref=f1e550]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e551]: Learn more
                  - link "Product image for Cucumber with Java-Build Automation Framework in lesser code Cucumber with Java-Build Automation Framework in lesser code Step by Step Cucumber BDD Approach to design the powerful Testing framework(Selenium,Appium,API) with very MINIMALCODE CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e555] [cursor=pointer]:
                    - /url: /p/cucumber-tutorial
                    - img "Product image for Cucumber with Java-Build Automation Framework in lesser code" [ref=f1e557]
                    - generic [ref=f1e558]:
                      - generic [ref=f1e559]:
                        - heading "Cucumber with Java-Build Automation Framework in lesser code" [level=2] [ref=f1e560]
                        - paragraph [ref=f1e561]: Step by Step Cucumber BDD Approach to design the powerful Testing framework(Selenium,Appium,API) with very MINIMALCODE
                        - paragraph [ref=f1e562]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e563]: Learn more
                  - link "Product image for Learn Protractor(Angular Automation) from scratch +Framework Learn Protractor(Angular Automation) from scratch +Framework Step by Step tutorial to understand Protractor using Javascript&Typescript +Framework development(Cucumber,Jasmine) CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e567] [cursor=pointer]:
                    - /url: /p/learn-protractor-angular-automation-from-scratch-framework
                    - img "Product image for Learn Protractor(Angular Automation) from scratch +Framework" [ref=f1e569]
                    - generic [ref=f1e570]:
                      - generic [ref=f1e571]:
                        - heading "Learn Protractor(Angular Automation) from scratch +Framework" [level=2] [ref=f1e572]
                        - paragraph [ref=f1e573]: Step by Step tutorial to understand Protractor using Javascript&Typescript +Framework development(Cucumber,Jasmine)
                        - paragraph [ref=f1e574]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e575]: Learn more
                  - link "Product image for SDET/Test Architect Essentials -Road to Full stack QA SDET/Test Architect Essentials -Road to Full stack QA Advanced Tutorial to Learn essential skills needed to transform your career from QA Engineer to SDET/Test Architect CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e579] [cursor=pointer]:
                    - /url: /p/sdet-test-architect-essentials-road-to-full-stack-qa
                    - img "Product image for SDET/Test Architect Essentials -Road to Full stack QA" [ref=f1e581]
                    - generic [ref=f1e582]:
                      - generic [ref=f1e583]:
                        - heading "SDET/Test Architect Essentials -Road to Full stack QA" [level=2] [ref=f1e584]
                        - paragraph [ref=f1e585]: Advanced Tutorial to Learn essential skills needed to transform your career from QA Engineer to SDET/Test Architect
                        - paragraph [ref=f1e586]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e587]: Learn more
                  - link "Product image for Robotic Process Automation(RPA) using UIPATH + Live Projects Robotic Process Automation(RPA) using UIPATH + Live Projects Automate Desktop Apps, Excel operations, PDF's Data ,Scanned Docs, Web, Files,emails etc using UIPATH -RPA Technology CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e591] [cursor=pointer]:
                    - /url: /p/robotic-process-automation-rpa-using-uipath-live-projects
                    - img "Product image for Robotic Process Automation(RPA) using UIPATH + Live Projects" [ref=f1e593]
                    - generic [ref=f1e594]:
                      - generic [ref=f1e595]:
                        - heading "Robotic Process Automation(RPA) using UIPATH + Live Projects" [level=2] [ref=f1e596]
                        - paragraph [ref=f1e597]: Automate Desktop Apps, Excel operations, PDF's Data ,Scanned Docs, Web, Files,emails etc using UIPATH -RPA Technology
                        - paragraph [ref=f1e598]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e599]: Learn more
                  - link "Product image for Selenium WebDriver with C# from Scratch - Nunit Framework Selenium WebDriver with C# from Scratch - Nunit Framework BRAND NEW COURSE - Become expert level Selenium C# Engineer and learn how to implement Automation framework from Scratch CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e603] [cursor=pointer]:
                    - /url: /p/selenium-webdriver-with-c-from-scratch-nunit-framework
                    - img "Product image for Selenium WebDriver with C# from Scratch - Nunit Framework" [ref=f1e605]
                    - generic [ref=f1e606]:
                      - generic [ref=f1e607]:
                        - heading "Selenium WebDriver with C# from Scratch - Nunit Framework" [level=2] [ref=f1e608]
                        - paragraph [ref=f1e609]: BRAND NEW COURSE - Become expert level Selenium C# Engineer and learn how to implement Automation framework from Scratch
                        - paragraph [ref=f1e610]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e611]: Learn more
                  - link "Product image for Learn GIT In depth with BitBucket- Practical work flows Learn GIT In depth with BitBucket- Practical work flows CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e615] [cursor=pointer]:
                    - /url: /p/learn-git-in-depth-with-bitbucket-practical-work-flows
                    - img "Product image for Learn GIT In depth with BitBucket- Practical work flows" [ref=f1e617]
                    - generic [ref=f1e618]:
                      - generic [ref=f1e619]:
                        - heading "Learn GIT In depth with BitBucket- Practical work flows" [level=2] [ref=f1e620]
                        - paragraph [ref=f1e621]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e622]: Learn more
                  - link "Product image for Microservices Contract Testing with Pact Microservices Contract Testing with Pact This Course explains Why/How to write contract tests for Testing Microservices using Pact Testing tool on Live Projects CourseBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e626] [cursor=pointer]:
                    - /url: /p/microservices-contract-testing-with-pact
                    - img "Product image for Microservices Contract Testing with Pact" [ref=f1e628]
                    - generic [ref=f1e629]:
                      - generic [ref=f1e630]:
                        - heading "Microservices Contract Testing with Pact" [level=2] [ref=f1e631]
                        - paragraph [ref=f1e632]: This Course explains Why/How to write contract tests for Testing Microservices using Pact Testing tool on Live Projects
                        - paragraph [ref=f1e633]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e634]: Learn more
                  - link [ref=f1e638] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/l/pdp/learn-testmu-ai-agentic-ai-quality-engineering-platform
                    - img "Product image for Learn TestMu AI - Agentic AI Quality Engineering Platform" [ref=f1e640]
                    - generic [ref=f1e641]:
                      - generic [ref=f1e642]:
                        - heading "Learn TestMu AI - Agentic AI Quality Engineering Platform" [level=2] [ref=f1e643]
                        - paragraph [ref=f1e644]: The future of software testing is being transformed by **Agentic AI**. In this course, you will learn how to use **TestMu AI** to plan, generate, execute, and analyze tests using intelligent AI agents. Explore the complete AI-powered testing lifecycle with **AI Test Manager** for planning, **KaneAI** for test generation from natural language and requirements, **HyperExecute** for scalable execution, and **Test Intelligence** for failure analysis, flaky test detection, and auto-healing. By the end of the course, you will be able to build AI-driven testing strategies, generate test cases automatically, execute tests efficiently across environments, and leverage AI insights to improve software quality. Perfect for QA engineers, automation testers, and professionals looking to stay ahead in the next generation of AI-powered Quality Engineering.
                        - paragraph [ref=f1e645]: Course•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e646]: Learn more
                  - link "Product image for 1:1 Mentorship -Career Guidance 1:1 Mentorship -Career Guidance CoachingBy Rahul Shetty (Venkatesh) Learn more" [ref=f1e650] [cursor=pointer]:
                    - /url: /l/coaching/1035074/11-mentorship
                    - img "Product image for 1:1 Mentorship -Career Guidance" [ref=f1e652]
                    - generic [ref=f1e653]:
                      - generic [ref=f1e654]:
                        - heading "1:1 Mentorship -Career Guidance" [level=2] [ref=f1e655]
                        - paragraph [ref=f1e656]: Coaching•By Rahul Shetty (Venkatesh)
                      - generic [ref=f1e657]: Learn more
                  - link "Product image for 2025 QA Hot skills to Standout in Job Market 2025 QA Hot skills to Standout in Job Market Playwright - A Trending Automation Framework. Compliment it with Gen Al for Testing. Your resume will stand out. Bundle Learn more" [ref=f1e661] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/p/2025-qa-hot-skills-to-standout-in-job-market
                    - img "Product image for 2025 QA Hot skills to Standout in Job Market" [ref=f1e663]
                    - generic [ref=f1e664]:
                      - generic [ref=f1e665]:
                        - heading "2025 QA Hot skills to Standout in Job Market" [level=2] [ref=f1e666]
                        - paragraph [ref=f1e667]: Playwright - A Trending Automation Framework. Compliment it with Gen Al for Testing. Your resume will stand out.
                        - paragraph [ref=f1e668]: Bundle
                      - generic [ref=f1e669]: Learn more
                  - link "category AI Development Essentials for QA Architects Learn LangChain 1.0 Typescript & build Model Context Protocol (MCP) servers from scratch using TypeScript for AI Agents, Tools, RAG Pipelines, Agentic RAG, MCP Integration & LangGraph Deployment Bundle Learn more" [ref=f1e673] [cursor=pointer]:
                    - /url: /l/bundle/746611/ai-development-essentials-for-qa-architects
                    - generic "No image available" [ref=f1e674]: category
                    - generic [ref=f1e676]:
                      - generic [ref=f1e677]:
                        - heading "AI Development Essentials for QA Architects" [level=2] [ref=f1e678]
                        - paragraph [ref=f1e679]: Learn LangChain 1.0 Typescript & build Model Context Protocol (MCP) servers from scratch using TypeScript for AI Agents, Tools, RAG Pipelines, Agentic RAG, MCP Integration & LangGraph Deployment
                        - paragraph [ref=f1e680]: Bundle
                      - generic [ref=f1e681]: Learn more
                  - link "Product image for AI Testing Master Class - Bundle 8 Courses AI Testing Master Class - Bundle 8 Courses Refer to AI-testing-learning-path to understand the recommended sequence and the order in which these courses should be taken. Bundle Learn more" [ref=f1e685] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/p/gen-al-al-agents-for-software-testing
                    - img "Product image for AI Testing Master Class - Bundle 8 Courses" [ref=f1e687]
                    - generic [ref=f1e688]:
                      - generic [ref=f1e689]:
                        - heading "AI Testing Master Class - Bundle 8 Courses" [level=2] [ref=f1e690]
                        - paragraph [ref=f1e691]: Refer to AI-testing-learning-path to understand the recommended sequence and the order in which these courses should be taken.
                        - paragraph [ref=f1e692]: Bundle
                      - generic [ref=f1e693]: Learn more
                  - 'link "Product image for ISTQB Certifications Bundle for QA Engineers ISTQB Certifications Bundle for QA Engineers Visit the link below for guidance on the recommended order to complete the courses in this bundle: https://rahulshettyacademy.com/qa-certifications-learning-path Three globally recognised ISTQB certifications, taken in the right order: Foundation Level (CTFL), then Generative AI (CT-GenAI), then AI Testing (CT-AI). One path, one bundle, from testing fundamentals to testing AI systems. Bundle Learn more" [ref=f1e697] [cursor=pointer]':
                    - /url: /l/bundle/826964/istqb-certifications-bundle
                    - img "Product image for ISTQB Certifications Bundle for QA Engineers" [ref=f1e699]
                    - generic [ref=f1e700]:
                      - generic [ref=f1e701]:
                        - heading "ISTQB Certifications Bundle for QA Engineers" [level=2] [ref=f1e702]
                        - paragraph [ref=f1e703]: "Visit the link below for guidance on the recommended order to complete the courses in this bundle: https://rahulshettyacademy.com/qa-certifications-learning-path Three globally recognised ISTQB certifications, taken in the right order: Foundation Level (CTFL), then Generative AI (CT-GenAI), then AI Testing (CT-AI). One path, one bundle, from testing fundamentals to testing AI systems."
                        - paragraph [ref=f1e704]: Bundle
                      - generic [ref=f1e705]: Learn more
                - navigation "pagination" [ref=f1e709]:
                  - list [ref=f1e710]:
                    - listitem [ref=f1e711]:
                      - generic [ref=f1e712] [cursor=pointer]: "1"
                    - listitem [ref=f1e713]:
                      - generic [ref=f1e714] [cursor=pointer]: "2"
                    - listitem [ref=f1e715]:
                      - generic "Go to next page" [ref=f1e716] [cursor=pointer]: Next
                - alert [ref=f1e720]: 54 products found
          - generic [ref=f1e723]:
            - generic [ref=f1e724]: © 2026 Rahul Shetty Academy
            - list [ref=f1e727]:
              - listitem [ref=f1e728]:
                - link "Terms of Use" [ref=f1e729] [cursor=pointer]:
                  - /url: https://courses.rahulshettyacademy.com/p/terms
              - listitem [ref=f1e730]:
                - link "Privacy Policy" [ref=f1e731] [cursor=pointer]:
                  - /url: https://courses.rahulshettyacademy.com/p/privacy
        - alert [ref=f1e732]
  - table [ref=e178]:
    - rowgroup [ref=e179]:
      - row [ref=e180]:
        - cell [ref=e181]:
          - list [ref=e182]:
            - listitem [ref=e183]:
              - heading [level=3] [ref=e184]:
                - link "Discount Coupons" [ref=e185] [cursor=pointer]:
                  - /url: "#"
            - listitem [ref=e186]:
              - link "REST API" [ref=e187] [cursor=pointer]:
                - /url: http://www.restapitutorial.com/
            - listitem [ref=e188]:
              - link "SoapUI" [ref=e189] [cursor=pointer]:
                - /url: https://www.soapui.org/
            - listitem [ref=e190]:
              - link "Appium" [ref=e191] [cursor=pointer]:
                - /url: https://courses.rahulshettyacademy.com/p/appium-tutorial
            - listitem [ref=e192]:
              - link "JMeter" [ref=e193] [cursor=pointer]:
                - /url: https://jmeter.apache.org/
        - cell [ref=e194]:
          - list [ref=e195]:
            - listitem [ref=e196]:
              - heading [level=3] [ref=e197]:
                - link "Latest News" [ref=e198] [cursor=pointer]:
                  - /url: "#"
            - listitem [ref=e199]:
              - link "Broken Link" [ref=e200] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/brokenlink
            - listitem [ref=e201]:
              - link "Dummy Content for Testing." [ref=e202] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e203]:
              - link "Dummy Content for Testing." [ref=e204] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e205]:
              - link "Dummy Content for Testing." [ref=e206] [cursor=pointer]:
                - /url: "#"
        - cell [ref=e207]:
          - list [ref=e208]:
            - listitem [ref=e209]:
              - heading [level=3] [ref=e210]:
                - link "Contact info" [ref=e211] [cursor=pointer]:
                  - /url: "#"
            - listitem [ref=e212]:
              - link "Dummy Content for Testing." [ref=e213] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e214]:
              - link "Dummy Content for Testing." [ref=e215] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e216]:
              - link "Dummy Content for Testing." [ref=e217] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e218]:
              - link "Dummy Content for Testing." [ref=e219] [cursor=pointer]:
                - /url: "#"
        - cell [ref=e220]:
          - list [ref=e221]:
            - listitem [ref=e222]:
              - heading [level=3] [ref=e223]:
                - link "Social Media" [ref=e224] [cursor=pointer]:
                  - /url: "#"
            - listitem [ref=e225]:
              - link "Facebook" [ref=e226] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e227]:
              - link "Twitter" [ref=e228] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e229]:
              - link "Google+" [ref=e230] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e231]:
              - link "Youtube" [ref=e232] [cursor=pointer]:
                - /url: "#"
  - generic [ref=e233]:
    - text: © 2019 Powered by
    - strong [ref=e234]:
      - link "Medianh Consulting" [ref=e235] [cursor=pointer]:
        - /url: http://www.medianhconsulting.com
  - status [ref=e236]
```

# Test source

```ts
  1  | const { test, expect } = require("@playwright/test");
  2  | 
  3  | test('Handling frames', async ({ page }) => {
  4  | 
  5  |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  6  |     const frame = page.frameLocator("#courses-iframe");
  7  |     // await page.pause();
  8  |     // await frame.getByRole('link', { name: 'Home' }).click();
  9  |     await frame.getByRole('link', { name: 'Courses', exact: true }).click();
  10 |     await frame.getByRole('button', { name: 'More' }).isVisible();
  11 |     await frame.getByRole('button', { name: 'More' }).click();
  12 |     // await page.waitForLoadState('networkidle');
> 13 |     await frame.getByRole('link', { name: 'Blog' }).waitFor({ state: 'visible', timeout: 30000 });
     |                                                     ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
  14 |     await frame.getByRole('link', { name: 'Blog' }).click();
  15 | })
  16 | 
  17 | test("Handling shadow doms", async ({ page }) => {
  18 |     await page.goto("https://selectorshub.com/xpath-practice-page/");
  19 |     const shadowhostOpen = page.locator("#userName");
  20 |     // await page.pause();
  21 |     //open shadow dom elements
  22 |     await shadowhostOpen.locator("#kils").fill("Qasim");
  23 |     await shadowhostOpen.locator("#pizza").fill("Pepperoni");
  24 |     //closed shadow dom elements
  25 |     // const shadowhostclose2 = page.locator("#concepts"); shadowhostclose2
  26 |     // await shadowhostclose2.locator("#training").fill("123 ABC");
  27 | 
  28 |     // const shadowhostClose = page.locator("#userPass");
  29 |     // await shadowhostClose.locator("#pwd").fill("123456");
  30 | })
  31 | 
  32 | test("Using JavaScript executor", async ({ page }) => {
  33 |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  34 |     // Get page title
  35 |     const title = await page.evaluate(() => {return document.title;
  36 |     });
  37 |     console.log("Page title:", title);
  38 |     // Scroll to bottom
  39 |     await page.evaluate(() => { window.scrollTo(0, document.body.scrollHeight);
  40 |     });
  41 |     // Get element text using JavaScript
  42 |     await page.locator("#displayed-text").fill("Muhammad Qasim");
  43 |     const text = await page.locator("#displayed-text").evaluate(element => {return element.value;
  44 |     });
  45 |     console.log("Input value:", text);
  46 | });
  47 | 
  48 | test("Handling dynamic elements", async ({ page }) => {
  49 | 
  50 |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  51 |     // Scroll to bottom
  52 |     await page.evaluate(() => { window.scrollTo(0, document.body.scrollHeight);
  53 |     });
  54 |     // console.log(window.document.body.scrollHeight);
  55 |     const height = await page.evaluate(() => {return document.body.scrollHeight;
  56 |     });
  57 |     console.log("Page height:", height);
  58 |     const input = page.locator("#displayed-text");
  59 |     await expect(input).toBeVisible();
  60 |     await page.getByRole('button', { name: 'Hide' }).click();
  61 |     await expect(input).toBeHidden();
  62 |     // Show input again
  63 |     await page.getByRole('button', { name: 'Show' }).click();
  64 |     await expect(input).toBeVisible();
  65 |     // Interact with dynamically displayed element
  66 |     await input.fill("Muhammad Qasim");
  67 | });
```