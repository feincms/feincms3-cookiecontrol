============
Contributing
============

Bug reports and pull requests are welcome on `GitHub
<https://github.com/feincms/feincms3-cookiecontrol/>`__.

The frontend sources live in ``src/``; the bundles below
``feincms3_cookiecontrol/static/`` are generated and committed to the
repository. Rebuild them after changing anything below ``src/``:

.. code-block:: shell

    yarn install
    yarn build

Run the tests using tox or pytest. The end-to-end tests drive a real browser
using playwright, which has to be installed once:

.. code-block:: shell

    playwright install chromium
    tox                                # full matrix
    pytest tests/testapp               # current environment
    pytest tests/testapp -m "not e2e"  # skip the browser tests

Build the documentation:

.. code-block:: shell

    tox -e docs

Linting and formatting runs through `pre-commit <https://pre-commit.com/>`__:

.. code-block:: shell

    pre-commit run -a
