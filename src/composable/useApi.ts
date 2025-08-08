import { ref, watch, onMounted, onUnmounted } from 'vue'

interface Option {
  value: number
  label: string
}

function debounce(fn: Function, delay = 500) {
  let timeoutId: number
  return (...args: any[]) => {
    clearTimeout(timeoutId)
    timeoutId = window.setTimeout(() => fn(...args), delay)
  }
}
////////////////////////////
// function delay(ms: number) {
//   return new Promise((resolve) => setTimeout(resolve, ms))
// }

export function useFetchUsers() {
  const data = ref<Option[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)
  const selected = ref<Option | null>(null)
  const searchQuery = ref('')

  let controller: AbortController | null = null ////////

  const fetchApi = async (query: string = '') => {
    ////////////////
    if (controller) {
      controller.abort()
    }
    ///////////////////////////////////////
    controller = new AbortController()
    const signal = controller.signal

    loading.value = true
    error.value = null
    try {
      const url = query
        ? `https://jsonplaceholder.typicode.com/users?name_like=${query}`
        : 'https://jsonplaceholder.typicode.com/users'

      // await delay(2000) /////////
      ///////////////
      if (signal.aborted) {
        return
      }
      ///////////////////////////
      const response = await fetch(url, { signal })
      if (signal.aborted) {
        return
      }

      if (!response.ok) throw new Error('Network error')
      const users = await response.json()
      ///////////////////
      if (!signal.aborted) {
        data.value = users.map((user: any) => ({ value: user.id, label: user.name }))
      }
    } catch (err: any) {
      /////////////////
      if (err.name === 'AbortError') {
        return
      }
      ///////////////
      if (!signal.aborted) {
        error.value = err.message
        data.value = []
      }
      /////////
    } finally {
      if (!signal.aborted) {
        loading.value = false
      }
    }
  }

  const debouncedFetch = debounce((newQuery: string) => {
    if (newQuery.length >= 3) {
      fetchApi(newQuery)
      return
    }
    fetchApi()
  }, 1)

  onMounted(() => {
    watch(searchQuery, debouncedFetch, { immediate: true })
  })

  onUnmounted(() => {
    if (controller) {
      controller.abort()
    }
  })

  return { data, loading, error, searchQuery, selected }
}

export function useFetchTodos() {
  const data = ref<Option[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)
  const selected = ref<Option | null>(null)
  const searchQuery = ref('')

  let controller: AbortController | null = null

  const fetchApi = async (query: string = '') => {
    if (controller) {
      controller.abort()
    }
    controller = new AbortController()
    const signal = controller.signal

    loading.value = true
    error.value = null

    try {
      const url = query
        ? `https://jsonplaceholder.typicode.com/todos?q=${query}&_limit=15`
        : 'https://jsonplaceholder.typicode.com/todos?_limit=15'
      // await delay(2000)
      const response = await fetch(url, { signal })
      if (signal.aborted) {
        return
      }

      if (!response.ok) throw new Error('Network error')
      const todos = await response.json()
      if (!signal.aborted) {
        data.value = todos.map((todo: any) => ({ value: todo.id, label: todo.title }))
      }
    } catch (err: any) {
      if (err.name === 'AbortError') {
        console.log('Fetch aborted')
        return
      }
      if (!signal.aborted) {
        error.value = err.message
        data.value = []
      }
    } finally {
      if (!signal.aborted) {
        loading.value = false
      }
    }
  }

  const debouncedFetch = debounce((newQuery: string) => {
    if (newQuery.length >= 3) {
      fetchApi(newQuery)
      return
    }
    fetchApi()
  }, 400)

  onMounted(() => {
    watch(searchQuery, debouncedFetch, { immediate: true })
  })

  onUnmounted(() => {
    if (controller) {
      controller.abort()
    }
  })

  return { data, loading, error, searchQuery, selected }
}

export function useFetchPhotos() {
  const data = ref<Option[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)
  const selected = ref<Option | null>(null)
  const searchQuery = ref('')

  let controller: AbortController | null = null

  const fetchApi = async (query: string = '') => {
    if (controller) {
      controller.abort()
    }
    controller = new AbortController()
    const signal = controller.signal

    loading.value = true
    error.value = null

    try {
      const url = query
        ? `https://jsonplaceholder.typicode.com/photos?q=${query}&_limit=15`
        : 'https://jsonplaceholder.typicode.com/photos?_limit=15'
      // await delay(2000)
      const response = await fetch(url, { signal })
      if (signal.aborted) {
        return
      }

      if (!response.ok) throw new Error('Network error')
      const photos = await response.json()
      if (!signal.aborted) {
        data.value = photos.map((photo: any) => ({ value: photo.id, label: photo.title }))
      }
    } catch (err: any) {
      if (err.name === 'AbortError') {
        console.log('Fetch aborted')
        return
      }
      if (!signal.aborted) {
        error.value = err.message
        data.value = []
      }
    } finally {
      if (!signal.aborted) {
        loading.value = false
      }
    }
  }

  const debouncedFetch = debounce((newQuery: string) => {
    if (newQuery.length >= 3) {
      fetchApi(newQuery)
      return
    }
    fetchApi()
  }, 400)

  onMounted(() => {
    watch(searchQuery, debouncedFetch, { immediate: true })
  })

  onUnmounted(() => {
    if (controller) {
      controller.abort()
    }
  })

  return { data, loading, error, searchQuery, selected }
}
