const { test, expect } = require('../../fixtures/testFixtures');
const { faker } = require('@faker-js/faker');

const { blockAds } = require('../../utils/adBlock');
const practiceFormData = require('../../TestData/practiceFormData.json');
const { readLoginDataFromExcel } = require("../../utils/excelReader");


const {HomePage} = require('../pages/homePage');
const {AboutPage} = require('../pages/aboutPage');
const {BlogPage} = require('../pages/blogPage');
const {LearnPage} = require('../pages/learnPage');
const {ContactPage} = require('../pages/contactPage');
const {PracticePage} = require('../pages/practicePage');
const {WebTablesPage} = require('../pages/Elements/webTablesPage');
const {DynamicPropertiesPage} = require('../pages/Elements/dynamicPropPage');
const {ShadowDomInIframePage} = require('../pages/Advanced/shadowDomInIframes');
const {NestedFramesInShadowDomPage} = require('../pages/Advanced/nestedFramesInShadowDom');
const {SpinnersAndWaitPage} = require('../pages/Advanced/spinnersAndWait');
const {PracticeFormPage} = require('../pages/Forms/practiceForm');
const {BrowserWindowsPage} = require('../pages/AFW/browserWindows');
const {AlertsPage} = require('../pages/AFW/alertsPage');
const {AccordianPage} = require('../pages/Widgets/accordianPage');
const { AutoCompletePage } = require('../pages/Widgets/autoComplete');
const { SliderPage } = require('../pages/Widgets/sliderPage');
const { ProgressBarPage } = require('../pages/Widgets/progressBar');
const { ToolTipsPage } = require('../pages/Widgets/tooltipPage');
const { MenuPage } = require('../pages/Widgets/menu');
const { SelectMenuPage } = require('../pages/Widgets/selectMenu');
const { SortablePage } = require('../pages/Interactions/sortable')
const { SelectablePage } = require('../pages/Interactions/selectablePage');
const { ResizablePage } = require('../pages/Interactions/resizablePage');
const { ContextMenuPage } = require('../pages/Interactions/contextMenuPage');
const { InfiniteScrollPage } = require('../pages/Interactions/infiniteScroll');
const {LoginPage} = require('../pages/BookStore/loginPage');
const {KeyboardNavigationPage} = require('../pages/Accessibility/keyboardNavigationPage');
const { LazyLoadingPage } = require('../pages/Performance/lazyLoading');
const { ResponsiveAdsPage } = require('../pages/AdsTesting/responsiveAdTesting')

test.beforeEach(async ({ page }) => {
    await blockAds(page);
});

test('Home page Test', async ({page}) => {
    const homePage = new HomePage(page);
    await homePage.gotoHomePage();
    await homePage.verifyTitle();
    await homePage.scrollToAndVerifyBlogSectionHeading();
    await homePage.clickStartPracticingLink();
    
});

test('About page Test', async ({page}) => {
    const aboutPage = new AboutPage(page);
    await aboutPage.gotoAndVerifyAboutPage();
    await aboutPage.verifyAboutPageHeading();
    await aboutPage.verifyContactInfoHeadingAndEmailText();
});

test('Blog page Test', async ({page}) => {
    const blogPage = new BlogPage(page);
    await blogPage.gotoBlogPage();
    await blogPage.verifyBlogPage();
    await blogPage.clickReadFullArticleLink();
    await blogPage.clickNextButtonAndPreviousButton();
});

test('Learn page Test', async ({page}) => {
    const learnPage = new LearnPage(page);
    await learnPage.gotoLearnPage();
    await learnPage.verifyLearnPage();
    await learnPage.verifyExploreTopicHeading();
    await learnPage.clickPythonTopicLink();
});

test('Contact page Test', async ({page}) => {
    const contactPage = new ContactPage(page);
    await contactPage.gotoAndVerifyContactPage();
    await contactPage.verifyContactFormFields();
    await contactPage.generateContactForm();
    await contactPage.clickSubmitButton();
    await contactPage.verifySuccessMessage();
});

test.describe('Practice Page ', () => {
    test('Tests Inside Practice Page', async({page}) => {
        const practicePage = new PracticePage(page);
        const webTablesPage = new WebTablesPage(page);
        const dynamicPropertiesPage = new DynamicPropertiesPage(page);
        const shadowDomInIframePage = new ShadowDomInIframePage(page);
        const nestedFramesInShadowDom = new NestedFramesInShadowDomPage(page);
        const spinnersAndWaitPage = new SpinnersAndWaitPage(page);
        const practiceFormPage = new PracticeFormPage(page);
        const browserWindowsPage = new BrowserWindowsPage(page);
        const alertsPage = new AlertsPage(page);
        const accordianPage = new  AccordianPage(page);
        const autoCompletePage = new AutoCompletePage(page);
        const sliderPage = new SliderPage(page);
        const progressBarPage = new ProgressBarPage(page);
        const tooltipsPage = new ToolTipsPage(page);
        const menuPage = new MenuPage(page);
        const selectMenuPage = new SelectMenuPage(page);
        const sortablePage = new SortablePage(page);
        const selectablePage = new SelectablePage(page);
        const resizablePage = new ResizablePage(page);
        const contextMenuPage = new ContextMenuPage(page);
        const infiniteScrollPage = new InfiniteScrollPage(page);
        const loginPage = new LoginPage(page);
        const keyboardNavigationPage = new KeyboardNavigationPage(page);
        const lazyLoadingPage = new LazyLoadingPage(page);
        const responsiveAdsPage = new ResponsiveAdsPage(page);

        // await test.step('Practice Page tests ', async() => { 
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.scrollToBottomAndBackToTop();
        //     // await practicePage.openWebTablesPage();
            
        // });

        // await test.step('WebTables Page tests',async() => {
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openWebTablesPage();
        //     await webTablesPage.verifyWebTablesPage();
        //     await webTablesPage.searchInWebTables('cantrell');
        //     await webTablesPage.verifySearchResults('Cantrell');
        
            
        // });

        // await test.step('Dynamic Properties Page tests', async() => {
        //     await practicePage.gotoAndVerifyPracticePage(); // if Dynamic Properties link is on /practice
        //     await practicePage.openDynamicPropertiesPage();
        //     await dynamicPropertiesPage.verifyDynamicPropertyPage();
        //     await dynamicPropertiesPage.verifyEnableAfter(4000);
        // });

        // await test.step('Shadow DOM in Iframes tests',async() => {
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openShadowDomInIframePage();
        //     await shadowDomInIframePage.verifyShadowDomInIframePage();
        //     await shadowDomInIframePage.clickDestinyAndVerifyAlert('Destiny Fulfilled!');
            
        // });

        // await test.step('Nested frames In Shadow DOM tests', async() => {
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openNestedFramesInShadowDomPage();
        //     await nestedFramesInShadowDom.verifyNestedFramesInShadowDomPage();
        //     await nestedFramesInShadowDom.verifyNestedFrames();
            
        // });

        // await test.step('Spinners and Wait tests', async() => {
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openSpinnersAndWaitPage();
        //     await spinnersAndWaitPage.verifyBeforeLoading();
        //     await spinnersAndWaitPage.verifyDuringLoading();
        //     await spinnersAndWaitPage.verifyAfterLoading(25000);

        // });

        // await test.step('Practice Form tests', async() => {
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openPracticeFormPage();
        //     await practiceFormPage.verifyPracticeFormPage();
        //     await practiceFormPage.fillAndSubmitForm(practiceFormData);
        //     await practiceFormPage.verifySubmission(`${practiceFormData.firstName} ${practiceFormData.lastName}`,2000);
        // })

        // await test.step('Browser Window tests', async() => {
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openBrowserWindowPage();
        //     await browserWindowsPage.verifyBrowserWindowsPage();
        //     await browserWindowsPage.verifyNewTab();
        //     await browserWindowsPage.verifyNewWindow();
            
        // })

        // await test.step('Alerts tests', async() => {
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openAlertsPage();
        //     await alertsPage.verifyAlertsPage();
        //     await alertsPage.handlePromptAlert('Playwright Test');
        // });


        // await test.step('Accordian tests', async() => {
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openAccordianPage();
        //     await accordianPage.verifyAccordianPage();
        //     await accordianPage.toggleFirstAccordian();
        // });

        // await test.step('Auto Complete tests', async () => {
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openAutoCompletePage();
        //     await autoCompletePage.verifyAutoCompletePage();
        //     await autoCompletePage.selectColor('Gr', 'Green');
        // });

        // await test.step('Slider tests', async () => {

        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openSliderPage();
        //     await sliderPage.verifySliderPage();
        //     await sliderPage.verifyInitialValue(25);
        //     await sliderPage.setSliderValueAndVerify(100);
        // });

        // await test.step('Progress Bar tests' , async() => {
            
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openProgressBarPage();
        //     await progressBarPage.verifyInitialState();
        //     await progressBarPage.clickStartButton()
        //     await progressBarPage.verifyRunningState();
        //     await progressBarPage.verifyCompletedState(20000);
        // });

        // await test.step('Tool Tips tests' , async() => {
            
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openTooltipsPage();
        //     await tooltipsPage.verifyToolTipsPage();
        //     await tooltipsPage.verifyButtonTooltipOnHover()
        // });

        // await test.step('Menu tests', async () => {
    
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openMenuPage();
        //     await menuPage.verifyMenuPage();
        //     await menuPage.hoverMainItem2ToSubSubItem1();
        // });

        // await test.step('Select Menu tests', async () => {

        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openSelectMenuPage();
        //     await selectMenuPage.verifySelectMenuPage();
        //     await selectMenuPage.verifyGroup1AndSelectOption1();
        // });
        
        // await test.step('Sortable tests', async () => {

        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openSortablePage();
        //     await sortablePage.verifySortablePage();
        //     await sortablePage.getItemsOrder();
        //     await sortablePage.dragItem2ToItem1AndVerify();
        // });

        // await test.step('Selectable tests', async () => {
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openSelectablePage();
        //     await selectablePage.verifySelectablePage();
        //     await selectablePage.selectFirstTwoItemsAndVerify();
        // });

        // await test.step('Resizable tests', async () => {

        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openResizablePage();
        //     await resizablePage.verifyResizablePage();
        //     await resizablePage.rightClickEdgeHoldAndDrag();
        // });

        // await test.step('Context Menu tests', async () => {

        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openContextMenuPage();
        //     await contextMenuPage.verifyContextMenuPage();
        //     await contextMenuPage.clickEditAndVerifyMessage();
        // });

        // await test.step('Infinite Scroll tests', async () => {

        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openInfiniteScrollPage();
        //     await infiniteScrollPage.verifyInfiniteScrollPage();
        //     await infiniteScrollPage.getCountValue();
        //     await infiniteScrollPage.scrollContainerAndVerifyNewCount(1500);
        // });
        
        // await test.step('Login Page tests', async () => {

        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openLoginPage();
        //     await loginPage.verifyLoginPage();
        //     await loginPage.verifyLoginPageElements();
        //     await loginPage.loginWithExcelData(0);
        //     await loginPage.verifyErrorMessage();
        // });

        // await test.step('Keyboard navigation tests', async () => {

        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openKeyboardNavigationPage();
        //     await keyboardNavigationPage.verifyKeyboardNavigationPage();
        //     await keyboardNavigationPage.selectAndUnselectDashboard();
        //     await keyboardNavigationPage.traverseAndVerifySkipNegativeTabIndex();
        // });

        // await test.step('Lazy loading tests', async () => {

        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openLazyLoadingPage();
        //     await lazyLoadingPage.verifyLazyLoadingPage();
        //     await lazyLoadingPage.getLoadedCountText();
        //     await lazyLoadingPage.verifyInitialLoad();
        //     await lazyLoadingPage.ScrollBottom(2000);
        //     await lazyLoadingPage.CheckFinalLoad()
        // });

        // await test.step('Responsive ads tests', async () => {
        //     await practicePage.gotoAndVerifyPracticePage();
        //     await practicePage.openResponsiveAdsPage();
        //     await responsiveAdsPage.verifyResponsiveAdsPage();
        //     await responsiveAdsPage.scrollFirstAdCompletelyIntoView()
        //     await responsiveAdsPage.verifyMobileAndDesktopResponsiveness();
        // });
    })
});
