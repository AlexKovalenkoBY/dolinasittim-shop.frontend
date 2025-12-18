<template>
  <div class="categories">
    <h2>Категории</h2>

    <!-- список категорий -->
    <ul>
      <li v-for="cat in categories" :key="cat.id">
        <strong>{{ cat.categoryName }}</strong> ({{ cat.categoryNameEnglish }}) - {{ cat.status }}
        <div v-if="cat.categoryImagePictureName">
          <img :src="'/api/images/' + cat.categoryImagePictureName" alt="category image" width="80"/>
        </div>
        <button @click="deleteCategory(cat.id)">Удалить</button>
        <button @click="toggleStatus(cat)">Переключить статус</button>
      </li>
    </ul>

    <!-- форма добавления -->
    <h3>Добавить категорию</h3>
    <input v-model="newCategory.categoryName" placeholder="Название" type="text" />
    <input v-model="newCategory.categoryNameEnglish" placeholder="Название (EN)" type="text" />
    <input type="file" accept="image/*" @change="onFileChange" />

    <!-- превью миниатюры -->
    <div v-if="previewUrl" class="preview">
      <p>Предварительный просмотр:</p>
      <img :src="previewUrl" alt="preview" width="120"/>
    </div>

    <button @click="createCategory">Создать</button>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const categories = ref([]);
const newCategory = ref({ categoryName: "", categoryNameEnglish: "" });
const selectedFile = ref(null);
const previewUrl = ref(null);

// загрузка всех категорий
const loadCategories = async () => {
  try {
    const res = await fetch("/api/categories");
    if (!res.ok) throw new Error("Ошибка загрузки категорий");
    categories.value = await res.json();
  } catch (err) {
    console.error(err);
  }
};

onMounted(loadCategories);

// обработка выбора файла
const onFileChange = (e) => {
  const file = e.target.files[0];

  // освобождаем старый объект, если был
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value);
  }

  if (file) {
    selectedFile.value = file;
    previewUrl.value = URL.createObjectURL(file);
  } else {
    selectedFile.value = null;
    previewUrl.value = null;
  }
};

// создать категорию
const createCategory = async () => {
  try {
    const formData = new FormData();
    formData.append("categoryName", newCategory.value.categoryName);
    formData.append("categoryNameEnglish", newCategory.value.categoryNameEnglish);
    if (selectedFile.value) {
      formData.append("image", selectedFile.value);
    }

    const res = await fetch("/api/categories", {
      method: "POST",
      body: formData,
    });
    if (res.ok) {
      await loadCategories();
      newCategory.value = { categoryName: "", categoryNameEnglish: "" };
      selectedFile.value = null;

      // освобождаем превью
      if (previewUrl.value) {
        URL.revokeObjectURL(previewUrl.value);
        previewUrl.value = null;
      }
    }
  } catch (err) {
    console.error(err);
  }
};

// обновить категорию (переключение статуса)
const toggleStatus = async (cat) => {
  const formData = new FormData();
  formData.append("categoryName", cat.categoryName);
  formData.append("categoryNameEnglish", cat.categoryNameEnglish);
  formData.append("status", cat.status === "ACTIVE" ? "INACTIVE" : "ACTIVE");

  try {
    const res = await fetch(`/api/categories/${cat.id}`, {
      method: "PUT",
      body: formData,
    });
    if (res.ok) {
      await loadCategories();
    }
  } catch (err) {
    console.error(err);
  }
};

// удалить категорию
const deleteCategory = async (id) => {
  try {
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      await loadCategories();
    }
  } catch (err) {
    console.error(err);
  }
};

// освобождаем превью при размонтировании компонента
onBeforeUnmount(() => {
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value);
  }
});
</script>

<style scoped>
.categories {
  padding: 1rem;
}
button {
  margin-left: 0.5rem;
}
img {
  margin-top: 0.5rem;
  border: 1px solid #ccc;
}
.preview {
  margin-top: 0.5rem;
}
</style>
