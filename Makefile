.PHONY: install lint lint-fix format test test-coverage

install:
	npm ci

lint:
	npx oxlint .

lint-fix:
	npx oxlint --fix .

format:
	npx oxfmt --write .

test:
	npx vitest run

test-coverage:
	npx vitest run --coverage