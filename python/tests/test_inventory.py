"""UI specs: inventory listing, sorting, and cart badge behavior."""
import pytest

from pages.inventory_page import InventoryPage

pytestmark = pytest.mark.ui


def test_sorting_by_price_low_to_high(logged_in_inventory: InventoryPage) -> None:
    logged_in_inventory.sort_by("lohi")
    prices = logged_in_inventory.item_prices()
    assert prices == sorted(prices)


def test_adding_items_updates_cart_badge(logged_in_inventory: InventoryPage) -> None:
    logged_in_inventory.add_item_to_cart("Sauce Labs Backpack")
    logged_in_inventory.expect_cart_count(1)
    logged_in_inventory.add_item_to_cart("Sauce Labs Bike Light")
    logged_in_inventory.expect_cart_count(2)
