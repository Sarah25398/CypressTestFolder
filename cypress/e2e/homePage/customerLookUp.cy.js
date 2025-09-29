
import { CustomerLookUp } from '../../pages/customerLookUp'
describe('Test Case verify Customer Look Up Page', () => {
    let customerLookUpPage;
    beforeEach(() => {
        customerLookUpPage = new CustomerLookUp();
        customerLookUpPage.visitCustomerLookUpPage();
    }),
        it('verify Customer Form List', () => {
            customerLookUpPage.verifyCustomerFormList();
        })
    it('verify Enter Data Onto Customer Form Input', () => {
        customerLookUpPage.verifyEnterDataOntoCustomerFormInput();
    })
})