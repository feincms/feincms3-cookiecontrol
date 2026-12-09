==============
JavaScript API
==============

Events
======

The banner dispatches events on ``window`` when the visitor decides:

``f3cc_consent_granted``
   The visitor clicked *Accept all cookies*.

``f3cc_consent_denied``
   The visitor clicked *Refuse non-essential cookies*.

.. code-block:: javascript

    window.addEventListener("f3cc_consent_granted", () => {
      // Start something which requires consent
    })

The events are only dispatched when the visitor clicks a button, not on page
loads where the decision is already known. Check the cookie for those:

.. code-block:: javascript

    const consentedToAll = /(?:^|;\s*)f3cc=all(?:;|$)/.test(document.cookie)

``f3cc/consent-mode-advanced.js`` (see :doc:`consent-mode`) uses exactly
these two mechanisms.


``window.f3ccRenderEmbeds()``
=============================

Reveals all :doc:`embeds <embedding>` on the page for which the visitor has
given their consent, either by accepting all cookies or for the provider
specifically. Call it after adding HTML containing embeds to the page:

.. code-block:: javascript

    container.insertAdjacentHTML("beforeend", html)
    window.f3ccRenderEmbeds?.()

``f3cc.js`` is loaded asynchronously; use optional chaining as shown if your
code may run before it.


Writing embeds by hand
======================

The notices produced by the :doc:`embedding <embedding>` helpers have the
following structure. The ``.f3cc`` wrapper is optional; the content of the
``<template>`` element replaces the wrapper (or the ``.f3cc-embed`` element
if there is no wrapper) once consent has been given:

.. code-block:: html

    <div class="f3cc">
      <div class="f3cc-embed" data-provider="youtube">
        <div class="f3cc-description">...</div>
        <button type="button" class="f3cc-button accept">Show the content</button>
        <template><iframe src="..."></iframe></template>
      </div>
    </div>
