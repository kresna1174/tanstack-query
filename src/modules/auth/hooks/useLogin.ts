import { api } from "@/utils/api"
import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "@tanstack/react-router";
import toast from "react-hot-toast"

export const useLogin = () => {
    const navigate = useNavigate();
    return useMutation({
        mutationFn: async ({
			email,
			password,
		}: {
			email: string;
			password: string;
		}) => {
            const response = await api.post('auth/login', {
                json: {
                    email,
                    password,
                },
            })
            const data: {data: {accessToken: string}} = await response.json()
            return data
        },
        onSuccess: (data) => {
			toast.success("Login berhasil");
			localStorage.setItem("token", data.data.accessToken);
			setTimeout(() => {
				navigate({ to: "/" });
			}, 1000);
		},
		onError: () => {
			toast.error("Login gagal");
		},
    })   
}