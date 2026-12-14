# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test\projectTest.spec.js >> Contact page Test
- Location: tests\test\projectTest.spec.js:76:1

# Error details

```
TimeoutError: page.waitForSelector: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('text=Thank you for your message! We\'ll get back to you soon.') to be visible

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - banner [ref=f1e3]:
    - generic [ref=f1e5]:
      - link "XQA" [ref=f1e6] [cursor=pointer]:
        - /url: /
      - button "Open menu" [ref=f1e7]
  - main [ref=f1e8]:
    - generic [ref=f1e10]:
      - heading "Contact Us" [level=1] [ref=f1e11]
      - paragraph [ref=f1e12]: We'd love to hear from you! Whether you have a question, feedback, or a business inquiry, our team is here to help. Fill out the form below and we'll get back to you as soon as possible.
    - generic [ref=f1e15]:
      - generic [ref=f1e17]:
        - heading "Send Us a Message" [level=2] [ref=f1e18]
        - generic [ref=f1e19]:
          - generic [ref=f1e20]:
            - generic [ref=f1e21]: Full Name *
            - textbox "Full Name *" [ref=f1e22]:
              - /placeholder: John Doe
          - generic [ref=f1e23]:
            - generic [ref=f1e24]: Email Address *
            - textbox "Email Address *" [ref=f1e25]:
              - /placeholder: john@example.com
          - generic [ref=f1e26]:
            - generic [ref=f1e27]: Phone Number (Optional)
            - textbox "Phone Number (Optional)" [ref=f1e28]:
              - /placeholder: +1 (555) 123-4567
          - generic [ref=f1e29]:
            - generic [ref=f1e30]: Subject *
            - combobox "Subject *" [ref=f1e32]:
              - option "Select a subject" [selected]
              - option "General Inquiry"
              - option "Business"
              - option "Support"
              - option "Feedback"
          - generic [ref=f1e33]:
            - generic [ref=f1e34]: Message *
            - textbox "Message *" [ref=f1e35]:
              - /placeholder: Please share your thoughts or questions...
          - button "Send Message" [ref=f1e36]
      - generic [ref=f1e38]:
        - heading "Contact Information" [level=2] [ref=f1e39]
        - generic [ref=f1e40]:
          - generic [ref=f1e46]:
            - heading "Email" [level=3] [ref=f1e47]
            - link "contact@xqa.io" [ref=f1e48] [cursor=pointer]:
              - /url: mailto:contact@xqa.io
          - generic [ref=f1e53]:
            - heading "Phone" [level=3] [ref=f1e54]
            - link "+1 (555) 123-4567" [ref=f1e55] [cursor=pointer]:
              - /url: tel:+15551234567
          - generic [ref=f1e61]:
            - heading "Address" [level=3] [ref=f1e62]
            - paragraph [ref=f1e63]: 123 Business StreetSuite 100New York, NY 10001United States
          - generic [ref=f1e69]:
            - heading "Business Hours" [level=3] [ref=f1e70]
            - paragraph [ref=f1e71]: Monday - Friday9:00 AM - 6:00 PM EST
    - generic [ref=f1e73]:
      - generic [ref=f1e74]:
        - heading "How Can We Help?" [level=2] [ref=f1e75]
        - paragraph [ref=f1e76]: Find answers to common questions below. If you need further assistance, don't hesitate to reach out.
      - generic [ref=f1e77]:
        - generic [ref=f1e78]:
          - heading "How quickly will I receive a response?" [level=3] [ref=f1e79]
          - paragraph [ref=f1e80]: We typically respond to all inquiries within 24-48 hours during business days. For urgent matters, please indicate this in your subject line.
        - generic [ref=f1e81]:
          - heading "What information should I include in my message?" [level=3] [ref=f1e82]
          - paragraph [ref=f1e83]: Please provide as much detail as possible about your inquiry. Include relevant context, specific questions, and any deadlines you may have.
        - generic [ref=f1e84]:
          - heading "Can I schedule a call or meeting?" [level=3] [ref=f1e85]
          - paragraph [ref=f1e86]: Yes! Please mention your preferred date and time in your message, and we'll do our best to accommodate your schedule.
        - generic [ref=f1e87]:
          - heading "Do you offer support for technical issues?" [level=3] [ref=f1e88]
          - paragraph [ref=f1e89]: Absolutely. Select 'Support' from the subject dropdown and describe your technical issue in detail. Our team will assist you promptly.
        - generic [ref=f1e90]:
          - heading "How can I provide feedback about your services?" [level=3] [ref=f1e91]
          - paragraph [ref=f1e92]: We love hearing from you! Select 'Feedback' from the subject dropdown and share your thoughts, suggestions, or experiences with us.
  - contentinfo [ref=f1e93]:
    - generic [ref=f1e94]:
      - generic [ref=f1e95]:
        - generic [ref=f1e96]:
          - heading "About XQA" [level=3] [ref=f1e97]
          - paragraph [ref=f1e98]: XQA is your trusted platform for quality content, professional insights, and valuable resources. We are dedicated to delivering excellence and empowering our community with knowledge and expertise.
        - generic [ref=f1e99]:
          - heading "Quick Links" [level=3] [ref=f1e100]
          - list [ref=f1e101]:
            - listitem [ref=f1e102]:
              - link "Home" [ref=f1e103] [cursor=pointer]:
                - /url: /
            - listitem [ref=f1e104]:
              - link "About" [ref=f1e105] [cursor=pointer]:
                - /url: /about
            - listitem [ref=f1e106]:
              - link "Blog" [ref=f1e107] [cursor=pointer]:
                - /url: /blog
            - listitem [ref=f1e108]:
              - link "Contact" [ref=f1e109] [cursor=pointer]:
                - /url: /contact
            - listitem [ref=f1e110]:
              - link "Practice" [ref=f1e111] [cursor=pointer]:
                - /url: /practice
            - listitem [ref=f1e112]:
              - link "Learn" [ref=f1e113] [cursor=pointer]:
                - /url: /learn
        - generic [ref=f1e114]:
          - heading "Contact Info" [level=3] [ref=f1e115]
          - list [ref=f1e116]:
            - listitem [ref=f1e117]:
              - generic [ref=f1e121]: contact@xqa.io
            - listitem [ref=f1e122]:
              - generic [ref=f1e125]: +1 (555) 123-4567
            - listitem [ref=f1e126]:
              - generic [ref=f1e130]: 123 Business Street, Suite 100, City, State 12345
      - generic [ref=f1e131]:
        - paragraph [ref=f1e132]: © 2026 xqa.io. All rights reserved.
        - generic [ref=f1e133]:
          - link "Privacy Policy" [ref=f1e134] [cursor=pointer]:
            - /url: /privacy
          - link "Terms of Service" [ref=f1e135] [cursor=pointer]:
            - /url: /terms
```

# Test source

```ts
  1  | const {test, expect} = require('@playwright/test');
  2  | const { faker } = require('@faker-js/faker');
  3  | 
  4  | exports.ContactPage = class ContactPage {
  5  |     constructor(page) {
  6  |         this.page = page;
  7  |         this.contactPageHeading = page.getByRole('heading', { name: /contact us/i }).first();
  8  |         this.nameInput = page.locator('#fullName');
  9  |         this.emailInput = page.locator('#email');
  10 |         this.subjectInput = page.locator('#subject');
  11 |         this.messageInput = page.locator('#message');
  12 |         this.submitButton = page.getByRole('button', { name: /Send Message/i }).first();
  13 |         this.successMessage = page.getByText('Thank you for your message! We\'ll get back to you soon.').first();
  14 |         this.SUBJECT_VALUES = ['general', 'business', 'support', 'feedback'];
  15 |     }
  16 | 
  17 |     async gotoAndVerifyContactPage() {
  18 |         await this.page.goto('https://www.xqa.io/contact');
  19 |         await expect(this.page).toHaveURL(/contact/i);
  20 |         await expect(this.contactPageHeading).toBeVisible();
  21 |     }
  22 | 
  23 |     async verifyContactFormFields() {
  24 |         await expect(this.nameInput).toBeVisible();
  25 |         await expect(this.emailInput).toBeVisible();
  26 |         await expect(this.subjectInput).toBeVisible();
  27 |         await expect(this.messageInput).toBeVisible();
  28 |         await expect(this.submitButton).toBeVisible();
  29 |     }
  30 | 
  31 |     async generateContactForm() {
  32 |         await this.nameInput.fill(faker.person.fullName());
  33 |         await this.emailInput.fill(faker.internet.email());
  34 |         await this.subjectInput.selectOption(faker.helpers.arrayElement(this.SUBJECT_VALUES));
  35 |         await this.messageInput.fill(faker.lorem.paragraph());
  36 |         
  37 |     }
  38 | 
  39 |     async clickSubmitButton() {
  40 |         await this.submitButton.click();
  41 |     }
  42 | 
  43 |     async verifySuccessMessage() {
> 44 |         await this.page.waitForSelector('text=Thank you for your message! We\'ll get back to you soon.', { timeout: 5000 });
     |                         ^ TimeoutError: page.waitForSelector: Timeout 5000ms exceeded.
  45 |         await expect(this.successMessage).toBeVisible();
  46 |         console.log("success messsage:",this.successMessage)
  47 |     }
  48 | }
```