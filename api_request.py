import requests

# 1. URL и заголовок User-Agent
url = "https://ghibliapi.vercel.app/films"
headers = {
    "User-Agent": "MyLearningDashboard/1.0"
}

try:
    # 2. Отправляем GET-запрос
    response = requests.get(url, headers=headers, timeout=10)

    # 3. Проверяем статус-код ответа
    if response.status_code == 200:
        print(f"Status: {response.status_code}")
        print(f"Content-Type: {response.headers.get('Content-Type')}")

        # 4. Преобразуем ответ в JSON
        films = response.json()

        # Дополнительное задание: общее количество фильмов
        print(f"Total movies: {len(films)}")

        # 5. Ищем фильм "Castle in the Sky" обычным циклом
        found = False
        for film in films:
            if film["title"] == "Castle in the Sky":
                print("\nMovie found!")
                print(f"Title: {film['title']}")
                print(f"Director: {film['director']}")
                found = True
                break

        if not found:
            print("\nMovie not found.")
    else:
        print(f"Ошибка запроса. Код ответа: {response.status_code}")

except requests.RequestException as error:
    print(f"Ошибка соединения: {error}")
