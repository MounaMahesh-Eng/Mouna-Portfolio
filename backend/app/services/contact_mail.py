"""Deliver contact messages to the portfolio owner over authenticated Gmail SMTP."""

from __future__ import annotations

import re
import smtplib
import ssl
from email.message import EmailMessage
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from app.schemas.api import ContactRequest


class ContactMailUnavailable(Exception):
    """Contact email could not be accepted by the mail server."""


_LOCAL_PART = re.compile(r"[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*")
_DOMAIN_LABEL = re.compile(r"[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?")


def valid_mailbox(address: str) -> bool:
    """Accept a single, ASCII dot-atom address without display names or controls."""
    if not isinstance(address, str) or len(address) > 254 or address.count("@") != 1:
        return False
    local, domain = address.split("@")
    labels = domain.split(".")
    return bool(
        len(local) <= 64
        and _LOCAL_PART.fullmatch(local)
        and len(labels) >= 2
        and all(_DOMAIN_LABEL.fullmatch(label) for label in labels)
    )


def send_contact_email(payload: ContactRequest, username: str, password: str, recipient: str) -> None:
    """Send a message and return only once the server has accepted it."""
    # Google displays app passwords in groups separated by spaces.
    password = password.replace(" ", "")
    if not password or not all(valid_mailbox(address) for address in (username, recipient, payload.email)):
        raise ContactMailUnavailable("Contact email is temporarily unavailable")

    connection = None
    try:
        message = EmailMessage()
        message["Subject"] = "New portfolio message"
        message["From"] = username
        message["To"] = recipient
        message["Reply-To"] = payload.email
        message.set_content(
            f"Name: {payload.name}\n"
            f"Email: {payload.email}\n"
            f"Subject: {payload.subject}\n\n"
            f"Message:\n{payload.message}\n"
        )

        connection = smtplib.SMTP_SSL(
            "smtp.gmail.com", 465, timeout=10, context=ssl.create_default_context()
        )
        connection.login(username, password)
        refused = connection.send_message(message, from_addr=username, to_addrs=[recipient])
        if refused:
            raise ContactMailUnavailable("Contact email is temporarily unavailable")
    except Exception:
        # SMTP errors can contain addresses or server details; expose neither.
        raise ContactMailUnavailable("Contact email is temporarily unavailable") from None
    finally:
        if connection is not None:
            try:
                # Avoid turning a successful delivery into a failure if QUIT fails.
                connection.close()
            except Exception:
                pass
