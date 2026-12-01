/** Central place for environment settings. Override with environment variables if needed. */
export const env = {
  baseURL: process.env.BASE_URL ?? 'https://opensource-demo.orangehrmlive.com',
  adminUser: process.env.ORANGEHRM_USER ?? 'Admin',
  adminPassword: process.env.ORANGEHRM_PASS ?? 'admin123',
};

export const routes = {
  login: '/web/index.php/auth/login',
  addEmployee: '/web/index.php/pim/addEmployee',
  systemUsers: '/web/index.php/admin/viewSystemUsers',
};
