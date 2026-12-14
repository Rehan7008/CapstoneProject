# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test\projectTest.spec.js >> Practice Page  >> Practice Page tests 
- Location: tests\test\projectTest.spec.js:119:9

# Error details

```
ReferenceError: practicePage is not defined
```

# Test source

```ts
  20  | const {PracticeFormPage} = require('../pages/Forms/practiceForm');
  21  | const {BrowserWindowsPage} = require('../pages/AFW/browserWindows');
  22  | const {AlertsPage} = require('../pages/AFW/alertsPage');
  23  | const {AccordianPage} = require('../pages/Widgets/accordianPage');
  24  | const { AutoCompletePage } = require('../pages/Widgets/autoComplete');
  25  | const { SliderPage } = require('../pages/Widgets/sliderPage');
  26  | const { ProgressBarPage } = require('../pages/Widgets/progressBar');
  27  | const { ToolTipsPage } = require('../pages/Widgets/tooltipPage');
  28  | const { MenuPage } = require('../pages/Widgets/menu');
  29  | const { SelectMenuPage } = require('../pages/Widgets/selectMenu');
  30  | const { SortablePage } = require('../pages/Interactions/sortable')
  31  | const { SelectablePage } = require('../pages/Interactions/selectablePage');
  32  | const { ResizablePage } = require('../pages/Interactions/resizablePage');
  33  | const { ContextMenuPage } = require('../pages/Interactions/contextMenuPage');
  34  | const { InfiniteScrollPage } = require('../pages/Interactions/infiniteScroll');
  35  | const {LoginPage} = require('../pages/BookStore/loginPage');
  36  | const {KeyboardNavigationPage} = require('../pages/Accessibility/keyboardNavigationPage');
  37  | const { LazyLoadingPage } = require('../pages/Performance/lazyLoading');
  38  | const { ResponsiveAdsPage } = require('../pages/AdsTesting/responsiveAdTesting')
  39  | 
  40  | test.beforeEach(async ({ page }) => {
  41  |     await blockAds(page);
  42  | });
  43  | 
  44  | test('Home page Test', async ({page}) => {
  45  |     const homePage = new HomePage(page);
  46  |     await homePage.gotoHomePage();
  47  |     await homePage.verifyTitle();
  48  |     await homePage.scrollToAndVerifyBlogSectionHeading();
  49  |     await homePage.clickStartPracticingLink();
  50  |     
  51  | });
  52  | 
  53  | test('About page Test', async ({page}) => {
  54  |     const aboutPage = new AboutPage(page);
  55  |     await aboutPage.gotoAndVerifyAboutPage();
  56  |     await aboutPage.verifyAboutPageHeading();
  57  |     await aboutPage.verifyContactInfoHeadingAndEmailText();
  58  | });
  59  | 
  60  | test('Blog page Test', async ({page}) => {
  61  |     const blogPage = new BlogPage(page);
  62  |     await blogPage.gotoBlogPage();
  63  |     await blogPage.verifyBlogPage();
  64  |     await blogPage.clickReadFullArticleLink();
  65  |     await blogPage.clickNextButtonAndPreviousButton();
  66  | });
  67  | 
  68  | test('Learn page Test', async ({page}) => {
  69  |     const learnPage = new LearnPage(page);
  70  |     await learnPage.gotoLearnPage();
  71  |     await learnPage.verifyLearnPage();
  72  |     await learnPage.verifyExploreTopicHeading();
  73  |     await learnPage.clickPythonTopicLink();
  74  | });
  75  | 
  76  | test('Contact page Test', async ({page}) => {
  77  |     const contactPage = new ContactPage(page);
  78  |     await contactPage.gotoAndVerifyContactPage();
  79  |     await contactPage.verifyContactFormFields();
  80  |     await contactPage.generateContactForm();
  81  |     await contactPage.clickSubmitButton();
  82  |     await contactPage.verifySuccessMessage();
  83  | });
  84  | 
  85  | test.describe('Practice Page ', () => {
  86  |     let practicePages;
  87  | 
  88  |   // Inner beforeEach: runs right after the top-level beforeEach for Practice Page tests
  89  |   test.beforeEach(async ({ page }) => {
  90  |     practicePages = {
  91  |          practicePage: new PracticePage(page),
  92  |          webTablesPage: new WebTablesPage(page),
  93  |          dynamicPropertiesPage: new DynamicPropertiesPage(page),
  94  |          shadowDomInIframePage: new ShadowDomInIframePage(page),
  95  |          nestedFramesInShadowDom: new NestedFramesInShadowDomPage(page),
  96  |          spinnersAndWaitPage: new SpinnersAndWaitPage(page),
  97  |          practiceFormPage: new PracticeFormPage(page),
  98  |          browserWindowsPage: new BrowserWindowsPage(page),
  99  |          alertsPage: new AlertsPage(page),
  100 |          accordianPage: new  AccordianPage(page),
  101 |          autoCompletePage: new AutoCompletePage(page),
  102 |          sliderPage: new SliderPage(page),
  103 |          progressBarPage: new ProgressBarPage(page),
  104 |          tooltipsPage: new ToolTipsPage(page),
  105 |          menuPage: new MenuPage(page),
  106 |          selectMenuPage: new SelectMenuPage(page),
  107 |          sortablePage: new SortablePage(page),
  108 |          selectablePage: new SelectablePage(page),
  109 |          resizablePage: new ResizablePage(page),
  110 |          contextMenuPage: new ContextMenuPage(page),
  111 |          infiniteScrollPage: new InfiniteScrollPage(page),
  112 |          loginPage: new LoginPage(page),
  113 |          keyboardNavigationPage: new KeyboardNavigationPage(page),
  114 |          lazyLoadingPage: new LazyLoadingPage(page),
  115 |          responsiveAdsPage: new ResponsiveAdsPage(page),
  116 |     }
  117 |   });
  118 | 
  119 |         test('Practice Page tests ', async() => { 
> 120 |             await practicePage.gotoAndVerifyPracticePage();
      |             ^ ReferenceError: practicePage is not defined
  121 |             await practicePage.scrollToBottomAndBackToTop();
  122 |             await practicePage.openWebTablesPage();
  123 |             
  124 |         });
  125 | 
  126 |         test('WebTables Page tests',async() => {
  127 |             // await practicePage.gotoAndVerifyPracticePage();
  128 |             // await practicePage.openWebTablesPage();
  129 |             await webTablesPage.verifyWebTablesPage();
  130 |             await webTablesPage.searchInWebTables("cantrell");
  131 |             await webTablesPage.verifySearchResults("Cantrell");
  132 |         
  133 |             
  134 |         });
  135 | 
  136 |         test('Dynamic Properties Page tests', async() => {
  137 |             await practicePage.gotoAndVerifyPracticePage(); // if Dynamic Properties link is on /practice
  138 |             await practicePage.openDynamicPropertiesPage();
  139 |             await dynamicPropertiesPage.verifyDynamicPropertyPage();
  140 |             await dynamicPropertiesPage.verifyEnableAfter(4000);
  141 |         });
  142 | 
  143 |         test('Shadow DOM in Iframes tests',async() => {
  144 |             await practicePage.gotoAndVerifyPracticePage();
  145 |             await practicePage.openShadowDomInIframePage();
  146 |             await shadowDomInIframePage.verifyShadowDomInIframePage();
  147 |             await shadowDomInIframePage.clickDestinyAndVerifyAlert('Destiny Fulfilled!');
  148 |             
  149 |         });
  150 | 
  151 |         test('Nested frames In Shadow DOM tests', async() => {
  152 |             await practicePage.gotoAndVerifyPracticePage();
  153 |             await practicePage.openNestedFramesInShadowDomPage();
  154 |             await nestedFramesInShadowDom.verifyNestedFramesInShadowDomPage();
  155 |             await nestedFramesInShadowDom.verifyNestedFrames();
  156 |             
  157 |         });
  158 | 
  159 |         test('Spinners and Wait tests', async() => {
  160 |             await practicePage.gotoAndVerifyPracticePage();
  161 |             await practicePage.openSpinnersAndWaitPage();
  162 |             await spinnersAndWaitPage.verifyBeforeLoading();
  163 |             await spinnersAndWaitPage.verifyDuringLoading();
  164 |             await spinnersAndWaitPage.verifyAfterLoading(25000);
  165 | 
  166 |         });
  167 | 
  168 |         test('Practice Form tests', async() => {
  169 |             await practicePage.gotoAndVerifyPracticePage();
  170 |             await practicePage.openPracticeFormPage();
  171 |             await practiceFormPage.verifyPracticeFormPage();
  172 |             await practiceFormPage.fillAndSubmitForm(practiceFormData);
  173 |             await practiceFormPage.verifySubmission(`${practiceFormData.firstName} ${practiceFormData.lastName}`,2000);
  174 |         })
  175 | 
  176 |         test('Browser Window tests', async() => {
  177 |             await practicePage.gotoAndVerifyPracticePage();
  178 |             await practicePage.openBrowserWindowPage();
  179 |             await browserWindowsPage.verifyBrowserWindowsPage();
  180 |             await browserWindowsPage.verifyNewTab();
  181 |             await browserWindowsPage.verifyNewWindow();
  182 |             
  183 |         })
  184 | 
  185 |         test('Alerts tests', async() => {
  186 |             await practicePage.gotoAndVerifyPracticePage();
  187 |             await practicePage.openAlertsPage();
  188 |             await alertsPage.verifyAlertsPage();
  189 |             await alertsPage.handlePromptAlert('Playwright Test');
  190 |         });
  191 | 
  192 | 
  193 |         test('Accordian tests', async() => {
  194 |             await practicePage.gotoAndVerifyPracticePage();
  195 |             await practicePage.openAccordianPage();
  196 |             await accordianPage.verifyAccordianPage();
  197 |             await accordianPage.toggleFirstAccordian();
  198 |         });
  199 | 
  200 |         test('Auto Complete tests', async () => {
  201 |             await practicePage.gotoAndVerifyPracticePage();
  202 |             await practicePage.openAutoCompletePage();
  203 |             await autoCompletePage.verifyAutoCompletePage();
  204 |             await autoCompletePage.selectColor('Gr', 'Green');
  205 |         });
  206 | 
  207 |         test('Slider tests', async () => {
  208 | 
  209 |             await practicePage.gotoAndVerifyPracticePage();
  210 |             await practicePage.openSliderPage();
  211 |             await sliderPage.verifySliderPage();
  212 |             await sliderPage.verifyInitialValue(25);
  213 |             await sliderPage.setSliderValueAndVerify(100);
  214 |         });
  215 | 
  216 |         test('Progress Bar tests' , async() => {
  217 |             
  218 |             await practicePage.gotoAndVerifyPracticePage();
  219 |             await practicePage.openProgressBarPage();
  220 |             await progressBarPage.verifyInitialState();
```