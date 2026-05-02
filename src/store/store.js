import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

export const useCounterStore = create(persist(devtools(immer((set) => {
    return {

        count: 0,
        incrementCount: () => {
            set((state) => {
                if (state.count < 15)
                    state.count++
            })
        },
        decrementCount: () => {
            set((state) => {
                if (state.count > 0)
                    state.count--
            })
        },
        resetCount: () => {
            set((state) => {
                state.count = 0
            })
        },
        haldPlus5Count: () => {
            set((state) => {
                if (state.count + 5 <= 15)
                    state.count += 5
            })
        }, haldMinus5Count: () => {
            set((state) => {
                if (state.count - 5 >= 0)
                     state.count -= 5
            })
        },
    }
}))), {
    name: "counterStore"
}
);

export const useUsersStore = create(devtools((set) => ({
    users: [],
    loading: false,
    error: null,

    fetchUsers: async () => {
        set({ loading: true, error: null });
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            if (!response.ok) throw new Error('Ошибка при загрузке');
            const data = await response.json();
            set({ users: data, loading: false });
        } catch (error) {
            set({ error: error.message, loading: false });
        }
    }
})));