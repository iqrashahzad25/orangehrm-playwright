import { test, expect } from '../../fixtures/test-fixtures';
import { loadData } from '../../utils/dataLoader';
import { recordActual, uniqueSuffix } from '../../utils/helpers';

const emp = loadData('employees.json');
const msg = loadData('messages.json');

test.describe('PIM - Add Employee', () => {
  test.beforeEach(async ({ adminLoggedIn, addEmployeePage }) => {
    await addEmployeePage.goto();
  });

  test('TC_07_PIM_AddEmployee_Valid', async ({ page, addEmployeePage }) => {
    await addEmployeePage.fillName(emp.valid.firstName, emp.valid.lastName);
    await addEmployeePage.save();
    await addEmployeePage.expectToast(msg.saved);
    await expect(page).toHaveURL(/viewPersonalDetails/);
    await expect(addEmployeePage.firstName).toHaveValue(emp.valid.firstName);
    await expect(addEmployeePage.lastName).toHaveValue(emp.valid.lastName);
    recordActual(`"${msg.saved}" toast shown; Personal Details opened for ${emp.valid.firstName} ${emp.valid.lastName}.`);
  });

  test('TC_10_PIM_AddEmployee_WithLoginDetails', async ({ page, addEmployeePage }) => {
    const user = `${emp.withLogin.usernamePrefix}${uniqueSuffix()}`;
    await addEmployeePage.fillName(emp.withLogin.firstName, emp.withLogin.lastName);
    await addEmployeePage.enableLogin();
    await addEmployeePage.fillLoginDetails(user, emp.withLogin.password);
    await addEmployeePage.save();
    await addEmployeePage.expectToast(msg.saved);
    await expect(page).toHaveURL(/viewPersonalDetails/);
    recordActual(`"${msg.saved}" toast shown; employee created with login username "${user}".`);
  });

  test('TC_19_PIM_AddEmployee_EmptyFirstName', async ({ page, addEmployeePage }) => {
    await addEmployeePage.fillName(emp.emptyFirstName.firstName, emp.emptyFirstName.lastName);
    await addEmployeePage.save();
    await expect(addEmployeePage.firstNameError).toHaveText(msg.required);
    await expect(page).toHaveURL(/addEmployee/);
    recordActual(`"${msg.required}" displayed under First Name; employee not saved.`);
  });
});
