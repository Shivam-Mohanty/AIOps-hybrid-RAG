
# Test Suite Stabilization Plan

## Objective
Integration tests in Phase 4 are currently hanging because the API layer is attempting to make live network calls to the LLM (Gemini) without a valid API key or mocking setup in the test environment. This plan resolves these issues by isolating the test suite, mocking external API calls, and fixing local module resolution (`ModuleNotFoundError`).

## Step 1: Pytest Path Configuration
* **Action:** Create a `pytest.ini` file in the root project directory.
* **Content:** Add the following configuration to force pytest to recognize the `src` directory and restrict test discovery to the `tests` folder:
  ini
  [pytest]
  pythonpath = .
  testpaths = tests


## Step 2: Deterministic Environment Variables

* **Action:** Create a new file at `tests/conftest.py`.
* **Action:** Implement a pytest fixture named `mock_env_vars` with `autouse=True`.
* **Action:** Use the `monkeypatch` utility within this fixture to safely set `GEMINI_API_KEY` to `dummy_test_key_123`.
* **Rule:** Ensure this fixture isolates the test environment completely from the local `.env` file to prevent accidental network calls or rate limits during CI/CD.

## Step 3: LLM Mocking Integration

* **Action:** Open `tests/test_phase4.py`.
* **Action:** Import `patch` from `unittest.mock`.
* **Action:** Decorate the test functions that hit the `/api/v1/query` endpoint with `@patch("src.generator.DiagnosticGenerator.generate")`.
* **Action:** Configure the mock object's `return_value` to output a predictable static string (e.g., `"Mocked diagnostic root cause"`).
* **Action:** Add an assertion in your test to verify the mock was called (`mock_generate.assert_called_once()`). This ensures the endpoint successfully reaches the final generation step without pausing for a real network request.

## Step 4: Verification

* **Action:** Run the automated test suite by executing `pytest` in the terminal.
* **Verification:** Confirm that the test suite executes in under a few seconds and that all Phase 4 API tests pass without hanging.