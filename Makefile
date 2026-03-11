.PHONY: install build dev clean

install:
	npm install

build: install
	npm run build

dev: build
	open dist/index.html

clean:
	rm -rf dist node_modules
