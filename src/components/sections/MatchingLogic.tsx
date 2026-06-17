
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Check, X } from "lucide-react"

export function MatchingLogic() {
  const data = [
    { capacity: "95%-100%", ev: true, solar: true, home: true, status: "Primary Life", color: "outline" },
    { capacity: "70%-85%", ev: false, solar: true, home: true, status: "Second Life", color: "default" },
    { capacity: "Below 60%", ev: false, solar: false, home: false, status: "Recycle Only", color: "destructive" },
  ]

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-headline font-bold mb-4">Intelligent Matching Logic</h2>
          <p className="text-muted-foreground">Strategic mapping of battery health to ideal applications.</p>
        </div>
        <div className="max-w-4xl mx-auto rounded-xl border bg-card overflow-hidden">
          <Table>
            <TableHeader className="bg-secondary/50">
              <TableRow>
                <TableHead>Capacity</TableHead>
                <TableHead>EV Use</TableHead>
                <TableHead>Solar Storage</TableHead>
                <TableHead>Home Backup</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row, i) => (
                <TableRow key={i}>
                  <TableCell className="font-semibold">{row.capacity}</TableCell>
                  <TableCell>{row.ev ? <Check className="text-primary" /> : <X className="text-muted-foreground opacity-50" />}</TableCell>
                  <TableCell>{row.solar ? <Check className="text-primary" /> : <X className="text-muted-foreground opacity-50" />}</TableCell>
                  <TableCell>{row.home ? <Check className="text-primary" /> : <X className="text-muted-foreground opacity-50" />}</TableCell>
                  <TableCell>
                    <Badge variant={row.color as any}>{row.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  )
}
