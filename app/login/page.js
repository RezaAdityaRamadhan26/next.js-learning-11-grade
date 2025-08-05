import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function CardDemo() {
  return (
    <div className="flex flex-col w-screen h-screen justify-center items-center">
    <Card className="w-full max-w-sm bg-black text-white">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription className={"text-white"}>
          Enter your email below to login to your account
        </CardDescription>
        <CardAction className={"text-white"}>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6 text-white">
            <div className="grid gap-2 text-white">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" required/>
            </div>
            <div className="grid gap-2">
              <div className="flex items-center text-white">
                <Label htmlFor="password" className={"text-white"}>Password</Label>
                <a href="#" className="ml-auto inline-block text-sm underline-offset-4 hover:underline">
                  Forgot your password?
                </a>
              </div>
              <Input id="password" type="password" required />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full text-white">
          Login
        </Button>
        <Button variant="outline" className="w-full text-black">
          Login with Google
        </Button>
      </CardFooter>
    </Card>
    </div>
  )
}
