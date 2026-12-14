# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test\projectTest.spec.js >> Practice Page  >> activites inside practice page
- Location: tests\test\projectTest.spec.js:86:5

# Error details

```
Error: locator.fill: value: expected string, got number
```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - generic [ref=f1e2]:
    - banner [ref=f1e3]:
      - generic [ref=f1e5]:
        - link "XQA" [ref=f1e6] [cursor=pointer]:
          - /url: /
        - navigation [ref=f1e7]:
          - link "Home" [ref=f1e8] [cursor=pointer]:
            - /url: /
          - link "About" [ref=f1e9] [cursor=pointer]:
            - /url: /about
          - link "Blog" [ref=f1e10] [cursor=pointer]:
            - /url: /blog
          - link "Practice" [ref=f1e11] [cursor=pointer]:
            - /url: /practice
          - link "Learn" [ref=f1e12] [cursor=pointer]:
            - /url: /learn
          - link "Contact" [ref=f1e13] [cursor=pointer]:
            - /url: /contact
    - generic [ref=f1e15]:
      - complementary [ref=f1e16]:
        - generic [ref=f1e18]:
          - generic [ref=f1e19]:
            - heading "QA Practice" [level=2] [ref=f1e20]
            - paragraph [ref=f1e21]: Sharpen your automation skills
          - generic [ref=f1e23]:
            - generic [ref=f1e24]:
              - button "Elements" [ref=f1e25]
              - generic [ref=f1e32]:
                - link "Text Box" [ref=f1e33] [cursor=pointer]:
                  - /url: /practice/text-box
                - link "Check Box" [ref=f1e36] [cursor=pointer]:
                  - /url: /practice/check-box
                - link "Radio Button" [ref=f1e40] [cursor=pointer]:
                  - /url: /practice/radio-button
                - link "Web Tables" [active] [ref=f1e47] [cursor=pointer]:
                  - /url: /practice/web-tables
                - link "Buttons" [ref=f1e50] [cursor=pointer]:
                  - /url: /practice/buttons
                - link "Dynamic Properties" [ref=f1e57] [cursor=pointer]:
                  - /url: /practice/dynamic-properties
            - generic [ref=f1e60]:
              - button "Advanced Level" [ref=f1e61]
              - generic [ref=f1e68]:
                - link "Shadow DOM" [ref=f1e69] [cursor=pointer]:
                  - /url: /practice/shadow-dom
                - link "Shadow DOM in Iframe" [ref=f1e72] [cursor=pointer]:
                  - /url: /practice/shadow-dom-in-iframe
                - link "Iframe in Shadow DOM" [ref=f1e75] [cursor=pointer]:
                  - /url: /practice/iframe-in-shadow-dom
                - link "Nested Frames in Shadow DOM" [ref=f1e78] [cursor=pointer]:
                  - /url: /practice/nested-frames-in-shadow-dom
                - link "Shadow DOM in Nested Frames" [ref=f1e81] [cursor=pointer]:
                  - /url: /practice/shadow-dom-in-nested-frames
                - link "Spinners & Wait" [ref=f1e84] [cursor=pointer]:
                  - /url: /practice/spinners
                - link "SVG Elements" [ref=f1e87] [cursor=pointer]:
                  - /url: /practice/svg-elements
            - generic [ref=f1e90]:
              - button "Forms" [ref=f1e91]
              - link "Practice Form" [ref=f1e100] [cursor=pointer]:
                - /url: /practice/practice-form
            - generic [ref=f1e104]:
              - button "Alerts, Frame & Windows" [ref=f1e105]
              - generic [ref=f1e112]:
                - link "Browser Windows" [ref=f1e113] [cursor=pointer]:
                  - /url: /practice/browser-windows
                - link "Alerts" [ref=f1e116] [cursor=pointer]:
                  - /url: /practice/alerts
                - link "Frames" [ref=f1e119] [cursor=pointer]:
                  - /url: /practice/frames
                - link "Nested Frames" [ref=f1e122] [cursor=pointer]:
                  - /url: /practice/nested-frames
                - link "Modal Dialogs" [ref=f1e125] [cursor=pointer]:
                  - /url: /practice/modal-dialogs
            - generic [ref=f1e128]:
              - button "Widgets" [ref=f1e129]
              - generic [ref=f1e136]:
                - link "Accordian" [ref=f1e137] [cursor=pointer]:
                  - /url: /practice/accordian
                - link "Auto Complete" [ref=f1e139] [cursor=pointer]:
                  - /url: /practice/auto-complete
                - link "Date Picker" [ref=f1e142] [cursor=pointer]:
                  - /url: /practice/date-picker
                - link "Slider" [ref=f1e145] [cursor=pointer]:
                  - /url: /practice/slider
                - link "Progress Bar" [ref=f1e147] [cursor=pointer]:
                  - /url: /practice/progress-bar
                - link "Tabs" [ref=f1e149] [cursor=pointer]:
                  - /url: /practice/tabs
                - link "Tool Tips" [ref=f1e152] [cursor=pointer]:
                  - /url: /practice/tool-tips
                - link "Menu" [ref=f1e155] [cursor=pointer]:
                  - /url: /practice/menu
                - link "Select Menu" [ref=f1e157] [cursor=pointer]:
                  - /url: /practice/select-menu
            - generic [ref=f1e159]:
              - button "Interactions" [ref=f1e160]
              - generic [ref=f1e170]:
                - link "Sortable" [ref=f1e171] [cursor=pointer]:
                  - /url: /practice/sortable
                - link "Selectable" [ref=f1e177] [cursor=pointer]:
                  - /url: /practice/selectable
                - link "Resizable" [ref=f1e180] [cursor=pointer]:
                  - /url: /practice/resizable
                - link "Droppable" [ref=f1e186] [cursor=pointer]:
                  - /url: /practice/droppable
                - link "Dragabble" [ref=f1e189] [cursor=pointer]:
                  - /url: /practice/dragabble
                - link "File Upload" [ref=f1e195] [cursor=pointer]:
                  - /url: /practice/file-upload
                - link "Context Menu" [ref=f1e199] [cursor=pointer]:
                  - /url: /practice/context-menu
                - link "Infinite Scroll" [ref=f1e204] [cursor=pointer]:
                  - /url: /practice/infinite-scroll
            - generic [ref=f1e207]:
              - button "Book Store Application" [ref=f1e208]
              - generic [ref=f1e216]:
                - link "Login" [ref=f1e217] [cursor=pointer]:
                  - /url: /practice/login
                - link "Book Store" [ref=f1e223] [cursor=pointer]:
                  - /url: /practice/books
                - link "Profile" [ref=f1e227] [cursor=pointer]:
                  - /url: /practice/profile
                - link "Book Store API" [ref=f1e233] [cursor=pointer]:
                  - /url: /practice/book-api
            - generic [ref=f1e236]:
              - button "Accessibility Testing" [ref=f1e237]
              - generic [ref=f1e247]:
                - link "Keyboard Navigation" [ref=f1e248] [cursor=pointer]:
                  - /url: /practice/keyboard-navigation
                - link "Screen Reader" [ref=f1e251] [cursor=pointer]:
                  - /url: /practice/screen-reader
                - link "Color Contrast" [ref=f1e254] [cursor=pointer]:
                  - /url: /practice/color-contrast
                - link "Skip Links" [ref=f1e257] [cursor=pointer]:
                  - /url: /practice/skip-links
            - generic [ref=f1e260]:
              - button "API Testing" [ref=f1e261]
              - generic [ref=f1e268]:
                - link "REST API Playground" [ref=f1e269] [cursor=pointer]:
                  - /url: /practice/rest-api-playground
                - link "WebSocket Testing" [ref=f1e272] [cursor=pointer]:
                  - /url: /practice/websocket-testing
                - link "API Error Handling" [ref=f1e275] [cursor=pointer]:
                  - /url: /practice/api-error-handling
            - generic [ref=f1e278]:
              - button "Security Testing" [ref=f1e279]
              - link "XSS Demo" [ref=f1e287] [cursor=pointer]:
                - /url: /practice/xss-demo
            - generic [ref=f1e290]:
              - button "Performance Testing" [ref=f1e291]
              - link "Lazy Loading" [ref=f1e299] [cursor=pointer]:
                - /url: /practice/lazy-loading
            - generic [ref=f1e302]:
              - button "Mobile Testing" [ref=f1e303]
              - link "Responsive Viewport" [ref=f1e310] [cursor=pointer]:
                - /url: /practice/responsive-viewport
            - generic [ref=f1e313]:
              - button "Ads Testing" [ref=f1e314]
              - generic [ref=f1e321]:
                - link "Simple Ads Testing" [ref=f1e322] [cursor=pointer]:
                  - /url: /practice/simple-ads-testing
                - link "Dynamic Ads Testing" [ref=f1e325] [cursor=pointer]:
                  - /url: /practice/dynamic-ads-testing
                - link "Responsive Ads Testing" [ref=f1e328] [cursor=pointer]:
                  - /url: /practice/responsive-ads-testing
      - main [ref=f1e331]:
        - generic [ref=f1e333]:
          - link "Back to Practice" [ref=f1e334] [cursor=pointer]:
            - /url: /practice
          - heading "Web Tables" [level=1] [ref=f1e341]
          - generic [ref=f1e343]:
            - generic [ref=f1e344]:
              - heading "Web Tables" [level=2] [ref=f1e345]
              - generic [ref=f1e346]:
                - generic [ref=f1e347]:
                  - button "Add" [ref=f1e348]
                  - searchbox "Type to search..." [ref=f1e353]
                - grid [ref=f1e355]:
                  - generic [ref=f1e356]:
                    - generic [ref=f1e357]: First Name
                    - generic [ref=f1e358]: Last Name
                    - generic [ref=f1e359]: Age
                    - generic [ref=f1e360]: Email
                    - generic [ref=f1e361]: Salary
                    - generic [ref=f1e362]: Department
                    - generic [ref=f1e363]: Action
                  - row [ref=f1e364]:
                    - gridcell "Cierra" [ref=f1e365]
                    - gridcell "Vega" [ref=f1e366]
                    - gridcell "39" [ref=f1e367]
                    - gridcell "cierra@example.com" [ref=f1e368]
                    - gridcell "10000" [ref=f1e369]
                    - gridcell "Insurance" [ref=f1e370]
                    - gridcell [ref=f1e371]:
                      - button "Edit" [ref=f1e372]
                      - button "Delete" [ref=f1e376]
                  - row [ref=f1e380]:
                    - gridcell "Alden" [ref=f1e381]
                    - gridcell "Cantrell" [ref=f1e382]
                    - gridcell "45" [ref=f1e383]
                    - gridcell "alden@example.com" [ref=f1e384]
                    - gridcell "12000" [ref=f1e385]
                    - gridcell "Compliance" [ref=f1e386]
                    - gridcell [ref=f1e387]:
                      - button "Edit" [ref=f1e388]
                      - button "Delete" [ref=f1e392]
                  - row [ref=f1e396]:
                    - gridcell "Kierra" [ref=f1e397]
                    - gridcell "Gentry" [ref=f1e398]
                    - gridcell "29" [ref=f1e399]
                    - gridcell "kierra@example.com" [ref=f1e400]
                    - gridcell "2000" [ref=f1e401]
                    - gridcell "Legal" [ref=f1e402]
                    - gridcell [ref=f1e403]:
                      - button "Edit" [ref=f1e404]
                      - button "Delete" [ref=f1e408]
                - generic [ref=f1e412]:
                  - generic [ref=f1e413]:
                    - button "Previous" [disabled]
                    - button "Next" [disabled]
                  - generic [ref=f1e414]:
                    - text: Page
                    - spinbutton [ref=f1e415]: "1"
                    - text: of 1
            - generic [ref=f1e417]:
              - generic [ref=f1e418] [cursor=pointer]:
                - heading "QA Automation Helper" [level=3] [ref=f1e422]
                - button [ref=f1e423]
              - generic [ref=f1e426]:
                - generic [ref=f1e427]:
                  - generic [ref=f1e428]:
                    - heading "Target IDs Key Element IDs" [level=4] [ref=f1e429]:
                      - generic [ref=f1e430]: Target IDs
                      - text: Key Element IDs
                    - generic [ref=f1e431]:
                      - generic [ref=f1e432]:
                        - generic [ref=f1e433]: "#addNewRecordButton"
                        - button "Copy ID" [ref=f1e434]
                      - generic [ref=f1e438]:
                        - generic [ref=f1e439]: "#searchBox"
                        - button "Copy ID" [ref=f1e440]
                      - generic [ref=f1e444]:
                        - generic [ref=f1e445]: "#edit-record-1"
                        - button "Copy ID" [ref=f1e446]
                      - generic [ref=f1e450]:
                        - generic [ref=f1e451]: "#delete-record-1"
                        - button "Copy ID" [ref=f1e452]
                  - generic [ref=f1e456]:
                    - heading "Selectors Suggested Locators" [level=4] [ref=f1e457]:
                      - generic [ref=f1e458]: Selectors
                      - text: Suggested Locators
                    - generic [ref=f1e459]:
                      - generic [ref=f1e460]:
                        - generic ".rt-tbody .rt-tr-group:nth-child(1)" [ref=f1e461]
                        - button [ref=f1e462]
                      - generic [ref=f1e466]:
                        - generic "input[type='search']" [ref=f1e467]
                        - button [ref=f1e468]
                      - generic [ref=f1e472]:
                        - generic "//div[@role='row'][1]//div[text()='Cierra']" [ref=f1e473]
                        - button [ref=f1e474]
                      - generic [ref=f1e478]:
                        - generic "//div[contains(@class, 'rt-tr-group')]" [ref=f1e479]
                        - button [ref=f1e480]
                - generic [ref=f1e484]:
                  - heading "Advance Testing Tips" [level=4] [ref=f1e485]
                  - list [ref=f1e488]:
                    - listitem [ref=f1e489]: "Table Navigation: Verify pagination controls are disabled on first/last pages."
                    - listitem [ref=f1e490]: "Search Functionality: Searching 'alden' should filter the table to 1 row."
                    - listitem [ref=f1e491]: "Dynamic IDs: Edit/Delete buttons often have IDs related to the row data (e.g., edit-record-1)."
    - generic [ref=f1e495]:
      - generic [ref=f1e496]: Ad Blocked
      - paragraph [ref=f1e497]: Support Free Automation Practice
      - paragraph [ref=f1e498]: Please consider disabling your ad blocker to keep XQA free for everyone.
    - contentinfo [ref=f1e499]:
      - generic [ref=f1e500]:
        - generic [ref=f1e501]:
          - generic [ref=f1e502]:
            - heading "About XQA" [level=3] [ref=f1e503]
            - paragraph [ref=f1e504]: XQA is your trusted platform for quality content, professional insights, and valuable resources. We are dedicated to delivering excellence and empowering our community with knowledge and expertise.
          - generic [ref=f1e505]:
            - heading "Quick Links" [level=3] [ref=f1e506]
            - list [ref=f1e507]:
              - listitem [ref=f1e508]:
                - link "Home" [ref=f1e509] [cursor=pointer]:
                  - /url: /
              - listitem [ref=f1e510]:
                - link "About" [ref=f1e511] [cursor=pointer]:
                  - /url: /about
              - listitem [ref=f1e512]:
                - link "Blog" [ref=f1e513] [cursor=pointer]:
                  - /url: /blog
              - listitem [ref=f1e514]:
                - link "Contact" [ref=f1e515] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=f1e516]:
                - link "Practice" [ref=f1e517] [cursor=pointer]:
                  - /url: /practice
              - listitem [ref=f1e518]:
                - link "Learn" [ref=f1e519] [cursor=pointer]:
                  - /url: /learn
          - generic [ref=f1e520]:
            - heading "Contact Info" [level=3] [ref=f1e521]
            - list [ref=f1e522]:
              - listitem [ref=f1e523]:
                - generic [ref=f1e527]: contact@xqa.io
              - listitem [ref=f1e528]:
                - generic [ref=f1e531]: +1 (555) 123-4567
              - listitem [ref=f1e532]:
                - generic [ref=f1e536]: 123 Business Street, Suite 100, City, State 12345
        - generic [ref=f1e537]:
          - paragraph [ref=f1e538]: © 2026 xqa.io. All rights reserved.
          - generic [ref=f1e539]:
            - link "Privacy Policy" [ref=f1e540] [cursor=pointer]:
              - /url: /privacy
            - link "Terms of Service" [ref=f1e541] [cursor=pointer]:
              - /url: /terms
  - alert [ref=f1e542]: Web Tables - Automation Testing Practice | XQA
```

# Test source

```ts
  1  | const {expect} = require('@playwright/test');
  2  | 
  3  | 
  4  | exports.WebTablesPage = class WebTablesPage {
  5  |     constructor(page) {
  6  |         this.page = page;
  7  |         this.webTablesPageHeading = page.getByRole('heading', { name: /Web Tables/i }).first();
  8  |         this.addButton = page.getByRole('button', { name: /Add/i }).first();
  9  |         this.searchBox = page.locator('#searchBox');
  10 |         this.grid = page.locator('div[role="grid"]');
  11 |         this.rows = this.grid.locator('div[role="row"]');
  12 |     }
  13 | 
  14 |     async verifyWebTablesPage() {
  15 |         await expect(this.page).toHaveURL(/web-tables/i);
  16 |         await expect(this.webTablesPageHeading).toBeVisible();
  17 |         await expect(this.addButton).toBeVisible();
  18 |         await expect(this.searchBox).toBeVisible();
  19 |         await expect(this.grid).toBeVisible();
  20 |     }
  21 | 
  22 |     async searchInWebTables(searchTerm) {
> 23 |         await this.searchBox.fill(searchTerm);
     |                              ^ Error: locator.fill: value: expected string, got number
  24 |         await this.page.waitForTimeout(1000); // Wait for 1 second to allow the table to update
  25 |     }
  26 | 
  27 |     async verifySearchResults(searchTerm) {
  28 |         const rowCount = await this.rows.count();
  29 |         for (let i = 0; i < rowCount; i++) {
  30 |             const rowText = await this.rows.nth(i).innerText();
  31 |             expect(rowText.toLowerCase()).toContain(searchTerm.toLowerCase());
  32 |         }
  33 |         
  34 |     }
  35 | 
  36 | }
```