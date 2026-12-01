import { test, expect } from '../../fixtures/test-fixtures';
import { recordActual } from '../../utils/helpers';

const widgets = [
  'Time at Work',
  'My Actions',
  'Quick Launch',
  'Buzz Latest Posts',
  'Employees on Leave Today',
  'Employee Distribution by Sub Unit',
  'Employee Distribution by Location',
];

test.describe('Dashboard', () => {
  test('TC_04_Dashboard_WidgetsDisplayed', async ({ adminLoggedIn, dashboardPage }) => {
    for (const w of widgets) {
      await expect(dashboardPage.widget(w), `Widget "${w}"`).toBeVisible();
    }
    recordActual(`All ${widgets.length} widgets displayed: ${widgets.join(', ')}.`);
  });
});
