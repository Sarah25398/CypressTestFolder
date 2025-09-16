import { HomePage } from '../../pages/homePage'

describe('Test Case verify HomePage', () => {
    let homePage;
    beforeEach(() => {
        homePage = new HomePage();
        homePage.visitHomePageSite();
    }),
        it('verifySolutionTextMenu', () => {
            homePage.verifySolutionTextMenu();
        }),
        it('verify LeftMenu to show all Text Data', () => {
            homePage.verifyLeftMenu();
        })
    it.skip('clickEachMenuItem', () => {
        homePage.clickEachMenuItem();
    })
    it.only('verify About Us Page having correct Attribute', () => {
        homePage.goToAboutUsPage();
    })

})
