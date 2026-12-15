<script setup lang="ts">
const snippet = `#include <iostream> int main { std::cout << "Hello, World!" << std::endl; return 0;
}`;
</script>

<template>
  <YpCode :code="snippet" language="cpp" show-line-numbers copyable />
</template>
