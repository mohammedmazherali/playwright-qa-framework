"""Shared pytest fixtures: base URL, page objects, authenticated session."""
import os

import pytest
from playwright.sync_api import Page

from pages.inventory_page import InventoryPage
from pages.login_page import LoginPage

BASE_URL = os.getenv("BASE_URL", "https://www.saucedemo.com")
API_URL = os.getenv("API_URL", "https://jsonplaceholder.typicode.com")
DEMO_USERNAME = os.getenv("DEMO_USERNAME", "standard_user")
DEMO_PASSWORD = os.getenv("DEMO_PASSWORD", "secret_sauce")


@pytest.fixture(scope="session")
def base_url() -> str:
    return BASE_URL


@pytest.fixture()
def login_page(page: Page) -> LoginPage:
    return LoginPage(page)


@pytest.fixture()
def logged_in_inventory(page: Page) -> InventoryPage:
    """Inventory page already authenticated as the standard demo user."""
    login = LoginPage(page)
    login.goto()
    login.login(DEMO_USERNAME, DEMO_PASSWORD)
    inventory = InventoryPage(page)
    inventory.expect_loaded()
    return inventory
