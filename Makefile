.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara284 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara284 demo

grafico:
	./bin/ara284 grafico > assets/grafico.svg

serve:
	./bin/ara284 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara284 grafico > /tmp/ara284-grafico-check.svg
	diff assets/grafico.svg /tmp/ara284-grafico-check.svg
	./bin/ara284 demo > /dev/null
	./bin/ara284 acompanhar exemplo/desafios.json > /dev/null

clean:
	rm -rf node_modules dist
