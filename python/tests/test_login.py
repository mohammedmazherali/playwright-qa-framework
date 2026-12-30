"""UI specs: login positive/negative paths."""
import pytest

from conftest import DEMO_PASSWORD, DEMO_USERNAME
from pages.inventory_page import InventoryPage
from pages.login_page import LoginPage

pytestmark = pytest.mark.ui


@pytest.mark.smoke
def test_standard_user_can_log_in(login_page: LoginPage) -> None:
    login_page.goto()
    login_page.login(DEMO_USERNAME, DEMO_PASSWORD)
    InventoryPage(login_page.page).expect_loaded()


def test_locked_out_user_sees_error(login_page: LoginPage) -> None:
    login_page.goto()
    login_page.login("locked_out_user", DEMO_PASSWORD)
    login_page.expect_error_containing("locked out")


def test_invalid_password_is_rejected(login_page: LoginPage) -> None:
    login_page.goto()
    login_page.login(DEMO_USERNAME, "wrong_password")
    login_page.expect_error_containing("Username and password do not match")
