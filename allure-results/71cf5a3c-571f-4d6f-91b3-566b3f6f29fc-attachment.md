# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test\projectTest.spec.js >> Practice Page  >> Select Menu tests
- Location: tests\test\projectTest.spec.js:242:9

# Error details

```
ReferenceError: practicePage is not defined
```

# Test source

```ts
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
  221 |             await progressBarPage.clickStartButton()
  222 |             await progressBarPage.verifyRunningState();
  223 |             await progressBarPage.verifyCompletedState(20000);
  224 |         });
  225 | 
  226 |         test('Tool Tips tests' , async() => {
  227 |             
  228 |             await practicePage.gotoAndVerifyPracticePage();
  229 |             await practicePage.openTooltipsPage();
  230 |             await tooltipsPage.verifyToolTipsPage();
  231 |             await tooltipsPage.verifyButtonTooltipOnHover()
  232 |         });
  233 | 
  234 |         test('Menu tests', async () => {
  235 |     
  236 |             await practicePage.gotoAndVerifyPracticePage();
  237 |             await practicePage.openMenuPage();
  238 |             await menuPage.verifyMenuPage();
  239 |             await menuPage.hoverMainItem2ToSubSubItem1();
  240 |         });
  241 | 
  242 |         test('Select Menu tests', async () => {
  243 | 
> 244 |             await practicePage.gotoAndVerifyPracticePage();
      |             ^ ReferenceError: practicePage is not defined
  245 |             await practicePage.openSelectMenuPage();
  246 |             await selectMenuPage.verifySelectMenuPage();
  247 |             await selectMenuPage.verifyGroup1AndSelectOption1();
  248 |         });
  249 |         
  250 |         test('Sortable tests', async () => {
  251 | 
  252 |             await practicePage.gotoAndVerifyPracticePage();
  253 |             await practicePage.openSortablePage();
  254 |             await sortablePage.verifySortablePage();
  255 |             await sortablePage.getItemsOrder();
  256 |             await sortablePage.dragItem2ToItem1AndVerify();
  257 |         });
  258 | 
  259 |         test('Selectable tests', async () => {
  260 |             await practicePage.gotoAndVerifyPracticePage();
  261 |             await practicePage.openSelectablePage();
  262 |             await selectablePage.verifySelectablePage();
  263 |             await selectablePage.selectFirstTwoItemsAndVerify();
  264 |         });
  265 | 
  266 |         test('Resizable tests', async () => {
  267 | 
  268 |             await practicePage.gotoAndVerifyPracticePage();
  269 |             await practicePage.openResizablePage();
  270 |             await resizablePage.verifyResizablePage();
  271 |             await resizablePage.rightClickEdgeHoldAndDrag();
  272 |         });
  273 | 
  274 |         test('Context Menu tests', async () => {
  275 | 
  276 |             await practicePage.gotoAndVerifyPracticePage();
  277 |             await practicePage.openContextMenuPage();
  278 |             await contextMenuPage.verifyContextMenuPage();
  279 |             await contextMenuPage.clickEditAndVerifyMessage();
  280 |         });
  281 | 
  282 |         test('Infinite Scroll tests', async () => {
  283 | 
  284 |             await practicePage.gotoAndVerifyPracticePage();
  285 |             await practicePage.openInfiniteScrollPage();
  286 |             await infiniteScrollPage.verifyInfiniteScrollPage();
  287 |             await infiniteScrollPage.getCountValue();
  288 |             await infiniteScrollPage.scrollContainerAndVerifyNewCount(1500);
  289 |         });
  290 |         
  291 |         test('Login Page tests', async () => {
  292 | 
  293 |             await practicePage.gotoAndVerifyPracticePage();
  294 |             await practicePage.openLoginPage();
  295 |             await loginPage.verifyLoginPage();
  296 |             await loginPage.verifyLoginPageElements();
  297 |             await loginPage.loginWithExcelData(0);
  298 |             await loginPage.verifyErrorMessage();
  299 |         });
  300 | 
  301 |         test('Keyboard navigation tests', async () => {
  302 | 
  303 |             await practicePage.gotoAndVerifyPracticePage();
  304 |             await practicePage.openKeyboardNavigationPage();
  305 |             await keyboardNavigationPage.verifyKeyboardNavigationPage();
  306 |             await keyboardNavigationPage.selectAndUnselectDashboard();
  307 |             await keyboardNavigationPage.traverseAndVerifySkipNegativeTabIndex();
  308 |         });
  309 | 
  310 |         test('Lazy loading tests', async () => {
  311 | 
  312 |             await practicePage.gotoAndVerifyPracticePage();
  313 |             await practicePage.openLazyLoadingPage();
  314 |             await lazyLoadingPage.verifyLazyLoadingPage();
  315 |             await lazyLoadingPage.getLoadedCountText();
  316 |             await lazyLoadingPage.verifyInitialLoad();
  317 |             await lazyLoadingPage.ScrollBottom(2000);
  318 |             await lazyLoadingPage.CheckFinalLoad()
  319 |         });
  320 | 
  321 |         test('Responsive ads tests', async () => {
  322 |             await practicePage.gotoAndVerifyPracticePage();
  323 |             await practicePage.openResponsiveAdsPage();
  324 |             await responsiveAdsPage.verifyResponsiveAdsPage();
  325 |             await responsiveAdsPage.scrollFirstAdCompletelyIntoView()
  326 |             await responsiveAdsPage.verifyMobileAndDesktopResponsiveness();
  327 |         });
  328 |     
  329 | });
  330 | 
  331 | 
```