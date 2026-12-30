"""API specs against JSONPlaceholder (public fake REST API).

Validates status codes, response shape, and data integrity.
"""
import pytest
import requests

from conftest import API_URL

pytestmark = pytest.mark.api
TIMEOUT = 15


@pytest.mark.smoke
def test_get_users_returns_expected_shape() -> None:
    response = requests.get(f"{API_URL}/users", timeout=TIMEOUT)
    assert response.status_code == 200
    users = response.json()
    assert isinstance(users, list) and users
    for user in users:
        assert {"id", "name", "email"} <= user.keys()
        assert "@" in user["email"]


def test_get_single_user() -> None:
    response = requests.get(f"{API_URL}/users/1", timeout=TIMEOUT)
    assert response.status_code == 200
    assert response.json()["id"] == 1


def test_get_unknown_user_returns_404() -> None:
    response = requests.get(f"{API_URL}/users/99999", timeout=TIMEOUT)
    assert response.status_code == 404


def test_create_user_echoes_payload() -> None:
    payload = {"name": "Mohammed Ali", "email": "ali1209mazher@gmail.com"}
    response = requests.post(f"{API_URL}/users", json=payload, timeout=TIMEOUT)
    assert response.status_code == 201
    created = response.json()
    assert created["name"] == payload["name"]
    assert "id" in created
