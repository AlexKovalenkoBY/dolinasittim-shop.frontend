<template>
  <footer>
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <h3>Долина Ситтим</h3>
          <p>Долина Ситтим — древнее название, которое произошло от дерева ситтим, то есть акации. С древних времен акация была символом возрождения, бессмертия и тайной красоты. Здесь, в "Долине Ситимм", мы создаем цветочные композиции, наполненные этим же символизмом, принося в вашу жизнь гармонию и красоту, рожденную самой природой!</p>
        </div>
        <div class="footer-section">
          <h3>Контакты</h3>
          <p>Телефон: +79670410949</p>
          <p>Email: </p>
          <p>Адрес: ИП г. Москва ул. Краснодарская д. 12, Отгрузка - Филёвский бульвар д. 4</p>
        </div>
        <div class="footer-section">
          <h3>Часы работы</h3>
          <h4>Прием заказов</h4>
          <p>Пн-ВС: 9:00 - 21:00</p>
          <h4>Доставка</h4>
          <p>Пн-Пт: 10:00 - 20:00</p>
          <p>Сб: 10:00 - 13:00</p>
        </div>
      </div>
      <div class="copyright">
        <p>&copy; 2023 Долина Ситтим. Все права защищены.</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer'
}
</script>

<style scoped>
footer {
  background-color: #333;
  color: white;
  padding: 30px 0;
  margin-top: 50px;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}

.footer-section {
  flex: 1;
  min-width: 250px;
  margin-bottom: 20px;
}

.footer-section h3 {
  margin-bottom: 15px;
  color: #d4a574;
  font-family: 'Cormorant Garamond', serif;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.footer-section p, .footer-section h4 {
  color: #ccc;
  margin-bottom: 10px;
  display: block;
}

.footer-section h4 {
  margin-top: 15px;
  color: #d4a574;
}

.copyright {
  text-align: center;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #444;
  color: #999;
}

@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
  }
}
</style>