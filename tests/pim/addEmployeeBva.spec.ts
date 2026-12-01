import { test, expect } from '../../fixtures/test-fixtures';
import { loadData } from '../../utils/dataLoader';
import { recordActual, uniqueSuffix } from '../../utils/helpers';

const emp = loadData('employees.json');
const msg = loadData('messages.json');
const bva = emp.bva;

test.describe('PIM - Add Employee (Boundary Value Analysis)', () => {
  test.beforeEach(async ({ adminLoggedIn, addEmployeePage }) => {
    await addEmployeePage.goto();
  });

  test('TC_21_BVA_FirstName_MaxLength30', async ({ page, addEmployeePage }) => {
    await addEmployeePage.fillName(bva.firstName30, emp.valid.lastName);
    await addEmployeePage.save();
    await addEmployeePage.expectToast(msg.saved);
    await expect(page).toHaveURL(/viewPersonalDetails/);
    recordActual(`30-character first name accepted; "${msg.saved}" toast displayed.`);
  });

  test('TC_22_BVA_FirstName_Exceeds30', async ({ page, addEmployeePage }) => {
    await addEmployeePage.fillName(bva.firstName31, emp.valid.lastName);
    await addEmployeePage.save();
    await expect(addEmployeePage.firstNameError).toHaveText(msg.max30);
    await expect(page).toHaveURL(/addEmployee/);
    recordActual(`31-character first name rejected with "${msg.max30}"; not saved.`);
  });

  test('TC_23_BVA_EmployeeId_Exceeds10', async ({ page, addEmployeePage }) => {
    await addEmployeePage.fillName(emp.valid.firstName, emp.valid.lastName);
    await addEmployeePage.setEmployeeId(bva.employeeId11);
    await addEmployeePage.save();
    await expect(addEmployeePage.fieldError('Employee Id')).toHaveText(msg.max10);
    await expect(page).toHaveURL(/addEmployee/);
    recordActual(`11-character Employee Id rejected with "${msg.max10}"; not saved.`);
  });

  test('TC_24_BVA_Username_Below5', async ({ page, addEmployeePage }) => {
    await addEmployeePage.fillName(emp.valid.firstName, emp.valid.lastName);
    await addEmployeePage.enableLogin();
    await addEmployeePage.fillLoginDetails(bva.username4, bva.validPassword);
    await addEmployeePage.save();
    await expect(addEmployeePage.fieldError('Username')).toHaveText(msg.usernameMin5);
    await expect(page).toHaveURL(/addEmployee/);
    recordActual(`4-character username rejected with "${msg.usernameMin5}"; not saved.`);
  });

  test('TC_25_BVA_Password_Below7', async ({ page, addEmployeePage }) => {
    await addEmployeePage.fillName(emp.valid.firstName, emp.valid.lastName);
    await addEmployeePage.enableLogin();
    await addEmployeePage.fillLoginDetails(`${bva.validUsernamePrefix}${uniqueSuffix()}`, bva.password6);
    await addEmployeePage.save();
    await expect(addEmployeePage.fieldError('Password')).toContainText(msg.passwordMin7);
    await expect(page).toHaveURL(/addEmployee/);
    recordActual(`6-character password rejected with "${msg.passwordMin7}"; not saved.`);
  });
});
